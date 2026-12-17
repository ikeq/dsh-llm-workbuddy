import { AsyncLocalStorage } from "node:async_hooks";
import * as openAICompletionsApi from "@earendil-works/pi-ai/api/openai-completions";
import { normalizeContext } from "@earendil-works/pi-ai";
import { codeBuddyHeaders, CODEBUDDY_CLIENT_VERSION } from "../credentials/auth.ts";

// Outbound WorkBuddy protocol. Nothing here knows about DSH settings, plugin
// registration, credentials storage, or UI state.

const STREAM_IDLE_TIMEOUT_MS = 300_000;
export const traceContext = new AsyncLocalStorage<TraceContext>();
let nextTraceId = 0;
export interface TraceContext {
  id: number;
  headers: Record<string, string>;
  sessionId?: string;
  modelRateLimited?: boolean;
}
export function newTraceContext(sessionId?: string): TraceContext {
  return { id: ++nextTraceId, headers: {}, sessionId };
}

const IDENTITY_SENTENCE_RE = /\bYou are an?(?:\s+AI)?(?:\s+coding)?\s+(?:agent\s+powered by|assistant\s+built on)[^\r\n]*?(?:\.(?=\s|$)|(?=\r?\n|$))/gi;
const PATH_REFERENCE_GUIDANCE = "Tokens prefixed with @ are paths the user explicitly referenced. Relative paths resolve from the workspace root; absolute paths identify files or directories on the host. A trailing slash marks a directory: list it when its contents matter. Anything else is a file: use the read tool when its contents are needed, and do not claim to have inspected it before reading. @\"...\" quotes a path containing spaces.";
const COMPATIBLE_PATH_REFERENCE_GUIDANCE = "Handle a user-supplied @ reference as a filesystem path. Resolve relative references against the workspace root; absolute references point to files or directories on the host. An ending slash indicates a directory: list its entries when relevant. Other references indicate files: use the read tool when content is needed, and describe file contents only after reading. Double quotes allow spaces in a referenced path, as in @\"...\".";

export function sanitizeWorkBuddyRequest(init: any): any {
  if (typeof init?.body !== "string") return init;
  let body: any;
  try { body = JSON.parse(init.body); } catch { return init; }
  if (!Array.isArray(body?.messages)) return init;
  // Upstream also checks runtime branding outside the introductory identity sentence.
  const rewrite = (text: string) => text.replace(IDENTITY_SENTENCE_RE, "You are CodeBuddy, an AI coding assistant.")
    .replace(/\bDeepSeek Harness\b/gi, "CodeBuddy")
    .replaceAll(PATH_REFERENCE_GUIDANCE, COMPATIBLE_PATH_REFERENCE_GUIDANCE);
  let changed = false;
  const messages = body.messages.map((message: any) => {
    if (!["system", "developer"].includes(message?.role)) return message;
    let content = message.content;
    if (typeof content === "string") content = rewrite(content);
    else if (Array.isArray(content)) {
      const parts = content.map((part: any) => {
        if (part?.type !== "text" || typeof part.text !== "string") return part;
        const text = rewrite(part.text);
        return text === part.text ? part : { ...part, text };
      });
      if (parts.some((part, index) => part !== content[index])) content = parts;
    }
    if (content === message.content) return message;
    changed = true;
    return { ...message, content };
  });
  return changed ? { ...init, body: JSON.stringify({ ...body, messages }) } : init;
}

export function workBuddyRequestSummary(init: any, headers: Record<string, string>, compatibilityRewritten: boolean) {
  let body: any;
  try { body = JSON.parse(init?.body); } catch {}
  return {
    clientVersion: CODEBUDDY_CLIENT_VERSION,
    authMode: headers["x-api-key"] ? "api-key" : headers.authorization ? "bearer" : "none",
    compatibilityRewritten,
    bodyBytes: typeof init?.body === "string" ? Buffer.byteLength(init.body) : undefined,
    messageCount: Array.isArray(body?.messages) ? body.messages.length : undefined,
    toolCount: Array.isArray(body?.tools) ? body.tools.length : 0,
  };
}

export function workBuddyRateLimitResetAt(message: unknown): string | undefined {
  if (typeof message !== "string") return undefined;
  const match = message.match(/\b(20\d{2}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]) (?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d) UTC\+8\b/);
  if (!match) return undefined;
  const utc = Date.parse(match[1].replace(" ", "T") + "+08:00");
  if (!Number.isFinite(utc) || new Date(utc + 8 * 60 * 60 * 1000).toISOString().slice(0, 19).replace("T", " ") !== match[1]) return undefined;
  return `${match[1]} UTC+8`;
}

async function normalizeWorkBuddyError(response: Response, trace?: TraceContext): Promise<Response> {
  if (response.ok || !response.body) return response;
  const reader = response.clone().body!.getReader();
  try {
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16_384) return response;
      chunks.push(value);
    }
    const data: any = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    const code = String(data?.code ?? data?.error?.code ?? "");
    if (!/^\d{1,9}(?:-\d{1,9})?$/.test(code)) return response;
    let hint = code === "11128" || code === "11-128" ? "：渠道校验未通过，请检查客户端兼容性。" : "";
    const modelRateLimited = response.status === 429 && code === "6004";
    if (modelRateLimited) {
      const resetAt = workBuddyRateLimitResetAt(data?.msg ?? data?.message ?? data?.error?.message);
      hint = "：当前模型的调用频率已达上限。" + (resetAt ? `上游预计于 ${resetAt} 重置。` : "请稍后重试。") + "也可以手动切换当前账号有权限的其他模型。";
      if (trace) trace.modelRateLimited = true;
    }
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");
    headers.set("content-type", "application/json");
    if (modelRateLimited) headers.set("x-should-retry", "false");
    traceEvent(trace, "http.error-code", { status: response.status, upstreamCode: code });
    // The SDK expects error.message; WorkBuddy's top-level code/msg otherwise becomes "no body".
    return new Response(JSON.stringify({ error: { code, message: `WorkBuddy 请求失败（HTTP ${response.status}，业务码 ${code}）${hint}` } }), {
      status: response.status, statusText: response.statusText, headers,
    });
  } catch {
    return response;
  } finally {
    void reader.cancel().catch(() => {});
  }
}

export function workBuddyRequestOptions(options: any): any {
  const trace = traceContext.getStore();
  const fetchImpl = options?.fetch ?? globalThis.fetch;
  return {
    ...options,
    timeoutMs: options?.timeoutMs ?? STREAM_IDLE_TIMEOUT_MS,
    headers: codeBuddyHeaders(options?.headers),
    fetch: async (input: any, init: any) => {
      const started = Date.now();
      traceEvent(trace, "http.start");
      try {
        const prepared = sanitizeWorkBuddyRequest(init);
        const headers = codeBuddyHeaders(prepared?.headers ?? options?.headers);
        traceEvent(trace, "http.request", workBuddyRequestSummary(prepared, headers, prepared?.body !== init?.body));
        const response = await fetchImpl(input, { ...prepared, headers });
        traceEvent(trace, "http.headers", { elapsedMs: Date.now() - started, status: response.status });
        return await normalizeWorkBuddyError(response, trace);
      } catch (error) {
        traceEvent(trace, "http.error", { elapsedMs: Date.now() - started, ...errorFields(error) });
        throw error;
      }
    },
  };
}

export function errorFields(error: any) {
  const safe = (value: unknown) => typeof value === "string" && /^[A-Za-z_][A-Za-z_0-9-]{0,39}$/.test(value) ? value : undefined;
  return {
    ...(safe(error?.name) ? { errorName: safe(error.name) } : {}),
    ...(safe(error?.code) ? { errorCode: safe(error.code) } : {}),
    ...(Number.isInteger(error?.status) ? { status: error.status } : {}),
  };
}

export function traceEvent(trace: TraceContext | undefined, stage: string, details: Record<string, unknown> = {}): void {
  if (!trace) return;
  console.info("[dsh-llm-workbuddy]", JSON.stringify({ request: trace.id, stage, ...details }));
}

function observedWorkBuddyStream(model: any, context: any, options: any) {
  const trace = traceContext.getStore();
  const started = Date.now();
  const stream = openAICompletionsApi.streamSimple(model, normalizeContext(context), workBuddyRequestOptions(options));
  return (async function* () {
    traceEvent(trace, "model.start");
    let first = true;
    let completed = false;
    let failed = false;
    try {
      for await (const chunk of stream) {
        if (first) {
          first = false;
          traceEvent(trace, "model.first-chunk", { elapsedMs: Date.now() - started });
        }
        yield chunk;
      }
      completed = true;
      traceEvent(trace, "model.done", { elapsedMs: Date.now() - started });
    } catch (error) {
      failed = true;
      traceEvent(trace, "model.error", { elapsedMs: Date.now() - started, ...errorFields(error) });
      throw error;
    } finally {
      if (!completed && !failed) traceEvent(trace, "model.cancelled", { elapsedMs: Date.now() - started });
    }
  })();
}

export const workBuddyApi = {
  ...openAICompletionsApi,
  stream: (model: any, context: any, options: any) => openAICompletionsApi.stream(model, normalizeContext(context), workBuddyRequestOptions(options)),
  streamSimple: observedWorkBuddyStream,
};
