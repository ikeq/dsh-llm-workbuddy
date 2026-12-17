import { randomBytes } from "node:crypto";
import { credentialRef } from "@deepseek-ai/dsh-credentials";
import { loginWorkBuddy, upsertWorkBuddyApiKey, upsertWorkBuddySession } from "../credentials/auth.ts";
import {
  readApiKeyStore,
  writeApiKeyStore,
  currentApiKeyState,
  readSessionStore,
  writeSessionStore,
  readSessionRouting,
  writeSessionRouting,
  sessionIdOf,
  clearSessionBindings,
  resolveSession,
  authenticationMode,
  configuredApiKeyRef,
  textLabel,
  currentStateView,
} from "../credentials/selection.ts";
import { fetchWorkBuddyCredits } from "../upstream/billing.ts";
import { createCheckinRunner } from "../upstream/checkin.ts";
import { WORKBUDDY_CHECKIN_REF } from "../shared/credentials.ts";

import { AUTH_ROUTE as ROUTE } from "../shared/routes.ts";
import { WORKBUDDY_PROVIDER as PROVIDER, LEGACY_WORKBUDDY_PROVIDER as LEGACY_PROVIDER } from "../shared/provider.ts";
import { WORKBUDDY_API_KEY_ENV as API_KEY_ENV } from "../shared/credentials.ts";

export function json(res: any, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}

export function localPost(req: any): boolean {
  const address = req.socket.remoteAddress;
  const loopback = address === "127.0.0.1" || address === "::1" || address === "::ffff:127.0.0.1";
  if (!loopback) return false;
  const origin = req.headers.origin;
  if (!origin) return req.headers["sec-fetch-site"] === "same-origin"
    || /(?:^|\s)@deepseek-ai\/dsh-desktop\/\d/.test(req.headers["user-agent"] ?? "");
  if (origin === "dsh-app://app") return true;
  try {
    return ["127.0.0.1", "localhost", "[::1]"].includes(new URL(origin).hostname);
  } catch {
    return false;
  }
}

export async function requestBody(req: any): Promise<Record<string, any>> {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk.toString();
    if (raw.length > 64 * 1024) throw new Error("请求体过大");
  }
  if (!raw.trim()) return {};
  try {
    const value = JSON.parse(raw);
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    throw new Error("请求参数格式无效");
  }
}

async function setMode(settings: any, mode: "api-key" | "token", apiKeyRef = API_KEY_ENV): Promise<void> {
  const config = settings.get("llm-pi-ai");
  const providers = config?.providers ?? {};
  const exists = Object.hasOwn(providers, PROVIDER);
  const legacy = !exists && Object.hasOwn(providers, LEGACY_PROVIDER) ? providers[LEGACY_PROVIDER] : undefined;
  const path = ["providers", PROVIDER];
  if (!exists) {
    const value = { ...(legacy ?? {}), ...(mode === "token" ? {} : { apiKeyEnv: apiKeyRef }) };
    await settings.mutate("llm-pi-ai", [
      { op: "set", path, value },
      ...(legacy ? [{ op: "unset", path: ["providers", LEGACY_PROVIDER] }] : []),
    ]);
    return;
  }
  await settings.mutate("llm-pi-ai", [
    {
      op: mode === "token" ? "unset" : "set",
      path: [...path, "apiKeyEnv"],
      ...(mode === "api-key" ? { value: apiKeyRef } : {}),
    },
    ...(Object.hasOwn(providers, LEGACY_PROVIDER) ? [{ op: "unset", path: ["providers", LEGACY_PROVIDER] }] : []),
  ]);
}

function settingsAccess(service: any, settingsNs: string): any {
  return {
    get: () => typeof service.get === "function"
      ? service.get(settingsNs)
      : service.describe().find((entry: any) => entry.ns === settingsNs)?.value,
    revision: () => typeof service.get !== "function" && typeof service.describe === "function"
      ? service.describe().find((entry: any) => entry.ns === settingsNs)?.revision
      : undefined,
    mutate: (_ns: string, ops: any, revision: number | undefined) => service.mutate(settingsNs, ops, revision),
  };
}

function validModelOverrides(models: unknown): boolean {
  if (!Array.isArray(models) || models.length > 100) return false;
  const ids = new Set();
  for (const model of models as any[]) {
    if (!model || typeof model !== "object" || Array.isArray(model)
      || typeof model.id !== "string" || !model.id.trim() || model.id.length > 200
      || ids.has(model.id)) return false;
    ids.add(model.id);
    if (model.name !== undefined && (typeof model.name !== "string" || model.name.length > 200)) return false;
    for (const key of ["contextWindow", "maxTokens"]) {
      if (model[key] !== undefined && (!Number.isSafeInteger(model[key]) || model[key] <= 0)) return false;
    }
    if (model.input !== undefined && (!Array.isArray(model.input)
      || model.input.some((value: unknown) => value !== "text" && value !== "image"))) return false;
  }
  return true;
}

export const __testing = Object.freeze({ settingsAccess, setMode, validModelOverrides, localPost });

function storedApiKeyRef(): string {
  return `WORKBUDDY_API_KEY_DSH_${Date.now().toString(36).toUpperCase()}_${randomBytes(6).toString("hex").toUpperCase()}`;
}

export function installWorkBuddyWeb(ctx: any, settingsNs = "llm-pi-ai"): void {
  ctx.inject(["webServer", "settings", "credentials"], (webCtx: any) => {
    const settings = settingsAccess(webCtx.settings, settingsNs);
    let loginPromise;
    const checkins = createCheckinRunner({
      readAccounts: async () => (await readSessionStore(webCtx.credentials)).sessions,
      resolveAccount: (id: string) => resolveSession(webCtx, id),
      readState: async () => {
        const value = await webCtx.credentials.resolve(credentialRef(WORKBUDDY_CHECKIN_REF));
        if (!value?.value) return {};
        try { return JSON.parse(value.value); } catch { throw new Error("签到记录损坏，请检查凭据存储"); }
      },
      writeState: (value: any) => webCtx.credentials.set(credentialRef(WORKBUDDY_CHECKIN_REF), JSON.stringify(value)),
    });
    const accountOverview = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许本机页面查询账号" });
      try { json(res, 200, { ok: true, ...(await checkins.snapshot()) }); }
      catch { json(res, 500, { ok: false, message: "读取签到记录失败" }); }
    };
    const checkin = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许本机页面签到" });
      try {
        const body = await requestBody(req);
        if (body.accountId !== undefined && (typeof body.accountId !== "string" || !body.accountId.trim())) return json(res, 400, { ok: false, message: "账号 ID 无效" });
        json(res, 200, { ok: true, ...(await checkins.run({ accountId: body.accountId, refreshOnly: body.refreshOnly === true })) });
      } catch { json(res, 500, { ok: false, message: "签到或保存结果失败，请刷新后重试" }); }
    };
    const currentState = async (requestedSessionId: unknown): Promise<any> => {
      const sessionId = sessionIdOf(requestedSessionId);
      const store = await readSessionStore(webCtx.credentials);
      const routing = await readSessionRouting(webCtx.credentials);
      const apiKeys = await currentApiKeyState(webCtx, settings);
      const globalMode = authenticationMode(settings.get("llm-pi-ai"));
      return currentStateView(store, routing, apiKeys, globalMode, sessionId);
    };
    const status = async (req: any, res: any) => {
      try {
        const sessionId = new URL(req.url, "http://127.0.0.1").searchParams.get("sessionId");
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "读取 WorkBuddy 认证状态失败" });
      }
    };
    const models = async (req: any, res: any) => {
      try {
        const providers = settings.get("llm-pi-ai")?.providers ?? {};
        const profile = providers[PROVIDER] ?? providers[LEGACY_PROVIDER];
        if (req.method === "GET") return json(res, 200, {
          ok: true,
          models: profile?.models ?? null,
          revision: settings.revision(),
        });
        if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
        if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面编辑模型" });
        const body = await requestBody(req);
        if (body.action === "discover") {
          return json(res, 200, { ok: true, models: await webCtx.llm.discoverModels(settingsNs, { provider: PROVIDER }) });
        }
        if (body.action !== "save" && body.action !== "reset") return json(res, 400, { ok: false, message: "模型操作无效" });
        if (body.action === "save" && !validModelOverrides(body.models)) return json(res, 400, { ok: false, message: "模型列表格式无效" });
        if (profile === undefined && body.action === "reset") return json(res, 200, { ok: true, models: null, revision: settings.revision() });
        const path = ["providers", providers[PROVIDER] === undefined && providers[LEGACY_PROVIDER] !== undefined ? LEGACY_PROVIDER : PROVIDER];
        const ops = profile === undefined
          ? [{ op: "set", path, value: { apiKeyEnv: API_KEY_ENV, ...(body.action === "save" ? { models: body.models } : {}) } }]
          : [body.action === "save"
            ? { op: "set", path: [...path, "models"], value: body.models }
            : { op: "unset", path: [...path, "models"] }];
        await settings.mutate("llm-pi-ai", ops, body.revision);
        return json(res, 200, { ok: true, models: body.action === "save" ? body.models : null, revision: settings.revision() });
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "编辑 WorkBuddy 模型失败" });
      }
    };
    const routing = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面切换会话认证" });
      try {
        const body = await requestBody(req);
        if (typeof body.enabled !== "boolean") return json(res, 400, { ok: false, message: "会话级认证开关参数无效" });
        const state = await readSessionRouting(webCtx.credentials);
        await writeSessionRouting(webCtx.credentials, { ...state, enabled: body.enabled });
        json(res, 200, await currentState(body.sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "切换会话级认证失败" });
      }
    };
    const unbind = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面解除会话认证" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        if (!sessionId) return json(res, 400, { ok: false, message: "缺少当前会话 ID" });
        const state = await readSessionRouting(webCtx.credentials);
        if (Object.hasOwn(state.bindings, sessionId)) {
          const bindings = { ...state.bindings };
          delete bindings[sessionId];
          await writeSessionRouting(webCtx.credentials, { ...state, bindings });
        }
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "解除会话认证失败" });
      }
    };
    const apiKey = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面切换认证方式" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        const routingState = await readSessionRouting(webCtx.credentials);
        const sessionRouting = routingState.enabled && sessionId;
        let ref = API_KEY_ENV;
        if (typeof body.keyId === "string" && body.keyId) {
          const state = await currentApiKeyState(webCtx, settings);
          const selected = state.apiKeys.find((entry: any) => entry.id === body.keyId);
          if (!selected) return json(res, 404, { ok: false, message: "没有找到该 WorkBuddy API Key" });
          if (!selected.configured) return json(res, 409, { ok: false, message: "该 API Key 已不可用，请删除后重新添加" });
          ref = selected.ref;
          if (!sessionRouting && !routingState.enabled) {
            const store = await readApiKeyStore(webCtx.credentials);
            await writeApiKeyStore(webCtx.credentials, { ...store, activeId: selected.kind === "dsh" ? selected.id : null });
          }
        }
        credentialRef(ref);
        if (routingState.enabled && !body.keyId) {
          const state = await currentApiKeyState(webCtx, settings);
          const selected = state.apiKeys.find((entry: any) => entry.ref === ref) ?? state.apiKeys.find((entry: any) => entry.configured);
          if (!selected?.configured) return json(res, 409, { ok: false, message: "未检测到可用 WorkBuddy API Key" });
          ref = selected.ref;
        }
        if (sessionRouting) {
          await writeSessionRouting(webCtx.credentials, {
            ...routingState,
            bindings: { ...routingState.bindings, [sessionId]: { mode: "api-key", apiKeyRef: ref } },
            lastUsed: { mode: "api-key", apiKeyRef: ref },
          });
        } else if (routingState.enabled) {
          await writeSessionRouting(webCtx.credentials, {
            ...routingState,
            lastUsed: { mode: "api-key", apiKeyRef: ref },
          });
        } else {
          await setMode(settings, "api-key", ref);
        }
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "切换 API Key 失败" });
      }
    };
    const addApiKey = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面保存 API Key" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        const value = typeof body.key === "string" ? body.key.trim() : "";
        if (!value) return json(res, 400, { ok: false, message: "请输入 API Key" });
        if (value.length > 16 * 1024) return json(res, 413, { ok: false, message: "API Key 长度超出限制" });
        const store = await readApiKeyStore(webCtx.credentials);
        const ref = storedApiKeyRef();
        const entry = {
          id: `dsh:${ref}`,
          ref,
          label: textLabel(body.label) ?? `DSH API Key ${store.entries.length + 1}`,
        };
        await webCtx.credentials.set(credentialRef(ref), value);
        try {
          const next = upsertWorkBuddyApiKey(store, entry);
          await writeApiKeyStore(webCtx.credentials, next);
          const routingState = await readSessionRouting(webCtx.credentials);
          if (routingState.enabled && sessionId) {
            await writeSessionRouting(webCtx.credentials, {
              ...routingState,
              bindings: { ...routingState.bindings, [sessionId]: { mode: "api-key", apiKeyRef: ref } },
              lastUsed: { mode: "api-key", apiKeyRef: ref },
            });
          } else if (routingState.enabled) {
            await writeSessionRouting(webCtx.credentials, {
              ...routingState,
              lastUsed: { mode: "api-key", apiKeyRef: ref },
            });
          } else {
            await setMode(settings, "api-key", ref);
          }
        } catch (error) {
          await webCtx.credentials.unset(credentialRef(ref));
          throw error;
        }
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "保存 API Key 失败" });
      }
    };
    const removeApiKey = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面删除 API Key" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        const store = await readApiKeyStore(webCtx.credentials);
        const entry = store.entries.find((item: any) => item.id === body.keyId);
        if (!entry) return json(res, 404, { ok: false, message: "没有找到该 WorkBuddy API Key" });
        const activeRef = configuredApiKeyRef(settings);
        await webCtx.credentials.unset(credentialRef(entry.ref));
        const remaining = store.entries.filter((item: any) => item.id !== entry.id);
        await writeApiKeyStore(webCtx.credentials, { version: 1, activeId: remaining[0]?.id, entries: remaining });
        await clearSessionBindings(webCtx.credentials, (binding) => binding.mode === "api-key" && binding.apiKeyRef === entry.ref);
        if (authenticationMode(settings.get("llm-pi-ai")) === "api-key" && activeRef === entry.ref) {
          const environment = await webCtx.credentials.resolve(credentialRef(API_KEY_ENV));
          let fallback = API_KEY_ENV;
          if (!environment?.value) {
            for (const candidate of remaining) {
              if ((await webCtx.credentials.resolve(credentialRef(candidate.ref)))?.value) {
                fallback = candidate.ref;
                break;
              }
            }
          }
          await setMode(settings, "api-key", fallback);
        }
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "删除 API Key 失败" });
      }
    };
    const token = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面切换认证方式" });
      try {
        const body = await requestBody(req);
        const store = await readSessionStore(webCtx.credentials);
        const sessionId = sessionIdOf(body.sessionId);
        const accountId = typeof body.accountId === "string" ? body.accountId : store.activeId;
        const active = store.sessions.find((entry: any) => entry.id === accountId);
        if (!active) return json(res, 409, { ok: false, message: "没有找到该 WorkBuddy 登录账号" });
        const routingState = await readSessionRouting(webCtx.credentials);
        if (routingState.enabled && sessionId) {
          await writeSessionRouting(webCtx.credentials, {
            ...routingState,
            bindings: { ...routingState.bindings, [sessionId]: { mode: "token", accountId: active.id } },
            lastUsed: { mode: "token", accountId: active.id },
          });
        } else if (routingState.enabled) {
          await writeSessionRouting(webCtx.credentials, {
            ...routingState,
            lastUsed: { mode: "token", accountId: active.id },
          });
        } else {
          await writeSessionStore(webCtx.credentials, { ...store, activeId: active.id });
          await setMode(settings, "token");
        }
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "切换令牌账号失败" });
      }
    };
    const credits = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面查询 WorkBuddy 积分" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        const selection = await currentState(sessionId);
        if (selection.mode !== "token") {
          return json(res, 200, {
            ok: true,
            accountId: null,
            credits: null,
            totalDosage: null,
            segments: [],
            unlimited: false,
            cycleResetTime: null,
            creditError: "积分查询仅支持 WorkBuddy 令牌登录",
            todayUsage: null,
            todayUsageError: "今日请求量查询仅支持 WorkBuddy 令牌登录",
          });
        }
        const session = await resolveSession(webCtx, sessionId ? selection.activeAccountId : body.accountId ?? selection.activeAccountId, sessionId);
        const result: any = await fetchWorkBuddyCredits(session);
        json(res, 200, {
          ok: true,
          accountId: session.id,
          credits: result.credits,
          totalDosage: result.totalDosage,
          segments: result.segments,
          unlimited: !!result.unlimited,
          cycleResetTime: result.cycleResetTime ?? null,
          creditError: result.creditError ?? null,
          todayUsage: result.todayUsage ?? null,
          todayUsageError: result.todayUsageError ?? null,
        });
      } catch (error) {
        json(res, 200, {
          ok: true,
          accountId: null,
          credits: null,
          totalDosage: null,
          segments: [],
          unlimited: false,
          cycleResetTime: null,
          creditError: error instanceof Error ? error.message : "查询 WorkBuddy 积分失败",
          todayUsage: null,
          todayUsageError: error instanceof Error ? error.message : "查询 WorkBuddy 今日请求量失败",
        });
      }
    };
    const login = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面登录" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        loginPromise ??= (async () => {
          const session = await loginWorkBuddy();
          const store = await readSessionStore(webCtx.credentials);
          const nextStore = upsertWorkBuddySession(store, session);
          await writeSessionStore(webCtx.credentials, nextStore);
          const routingState = await readSessionRouting(webCtx.credentials);
          if (routingState.enabled && sessionId) {
            await writeSessionRouting(webCtx.credentials, {
              ...routingState,
              bindings: { ...routingState.bindings, [sessionId]: { mode: "token", accountId: nextStore.activeId } },
              lastUsed: { mode: "token", accountId: nextStore.activeId },
            });
          } else if (routingState.enabled) {
            await writeSessionRouting(webCtx.credentials, {
              ...routingState,
              lastUsed: { mode: "token", accountId: nextStore.activeId },
            });
          } else {
            await setMode(settings, "token");
          }
        })().finally(() => {
          loginPromise = undefined;
        });
        await loginPromise;
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "WorkBuddy 登录失败" });
      }
    };
    const remove = async (req: any, res: any) => {
      if (req.method !== "POST") return json(res, 405, { ok: false, message: "Method not allowed" });
      if (!localPost(req)) return json(res, 403, { ok: false, message: "只允许从本机 DSH 页面管理登录账号" });
      try {
        const body = await requestBody(req);
        const sessionId = sessionIdOf(body.sessionId);
        const store = await readSessionStore(webCtx.credentials);
        const accountId = typeof body.accountId === "string" ? body.accountId : store.activeId;
        const sessions = store.sessions.filter((entry: any) => entry.id !== accountId);
        if (sessions.length === store.sessions.length) return json(res, 404, { ok: false, message: "没有找到该 WorkBuddy 登录账号" });
        const activeId = accountId === store.activeId ? sessions[0]?.id : store.activeId;
        await writeSessionStore(webCtx.credentials, { version: 1, activeId, sessions });
        await clearSessionBindings(webCtx.credentials, (binding) => binding.mode === "token" && binding.accountId === accountId);
        json(res, 200, await currentState(sessionId));
      } catch (error) {
        json(res, 500, { ok: false, message: error instanceof Error ? error.message : "删除令牌账号失败" });
      }
    };
    webCtx.effect(() => {
      const dispose = [
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/accounts`, handler: accountOverview }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/checkin`, handler: checkin }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/status`, handler: status }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/models`, handler: models }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/routing`, handler: routing }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/unbind`, handler: unbind }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/api-key`, handler: apiKey }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/api-key/add`, handler: addApiKey }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/api-key/remove`, handler: removeApiKey }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/token`, handler: token }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/credits`, handler: credits }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/login`, handler: login }),
        webCtx.webServer.register({ kind: "exact", path: `${ROUTE}/remove`, handler: remove }),
      ];
      let disposed = false, scheduled = false;
      const automaticCheckin = () => {
        if (disposed || scheduled) return;
        scheduled = true;
        checkins.run({ automatic: true }).catch(() => {
          webCtx.logger?.warn?.("WorkBuddy 自动签到未完成，请在账号面板检查或重试");
        }).finally(() => { scheduled = false; });
      };
      automaticCheckin();
      const timer = setInterval(automaticCheckin, 60_000);
      timer.unref?.();
      return () => { disposed = true; clearInterval(timer); checkins.stop(); dispose.forEach((fn) => fn()); };
    }, "llm-workbuddy: web login routes");
  });
}
