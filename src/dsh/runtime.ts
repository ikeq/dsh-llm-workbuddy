import { AsyncLocalStorage } from "node:async_hooks";
import * as dshCredentials from "@deepseek-ai/dsh-credentials";
import { launchEnvironmentOf } from "@deepseek-ai/dsh-launch-environment";
import * as dshLlm from "@deepseek-ai/dsh-llm";
import { Config, PiAiAdapter } from "@deepseek-ai/dsh-llm-pi-ai";
import * as dshSettings from "@deepseek-ai/dsh-settings";
import { builtinProviders } from "@earendil-works/pi-ai/providers/all";
import {
  WORKBUDDY_SESSION_REF,
  WORKBUDDY_SESSIONS_REF,
  WORKBUDDY_SESSION_ROUTING_REF,
  LEGACY_SESSION_REF,
  LEGACY_SESSIONS_REF,
  activeWorkBuddySession,
  createWorkBuddySessionStore,
  createWorkBuddySessionRoutingState,
  parseWorkBuddySession,
  parseWorkBuddySessions,
  parseWorkBuddySessionRouting,
  refreshWorkBuddySession,
  serializeWorkBuddySession,
  serializeWorkBuddySessionRouting,
  serializeWorkBuddySessions,
  sessionCacheDeadline,
  sessionNeedsRefresh,
} from "../credentials/auth.ts";
import { sessionBindingFor } from "../credentials/selection.ts";
import { installWorkBuddyWeb } from "../web/routes.ts";
import { installWorkBuddyUsage } from "../usage/route.ts";
import { probeEndpoint } from "../providers/discovery.ts";
import { genericProvider } from "../providers/generic.ts";
import { authenticationHeaders, modelsFromConfig, workBuddyApiKeyAuth } from "../upstream/models.ts";
import { workBuddyRequestOptions, workBuddyRequestSummary } from "../upstream/protocol.ts";
import {
  FALLBACK_MODELS,
  fetchWorkBuddyModels,
  selectWorkBuddyModels,
  workBuddyProvider,
} from "../upstream/models.ts";
import {
  errorFields,
  newTraceContext,
  traceContext,
  traceEvent,
} from "../upstream/protocol.ts";
import {
  prepareWorkBuddyOptions,
  stripUnsupportedReplay,
  normalizeWorkBuddyReplay,
} from "../upstream/replay.ts";
import {
  providerSettings,
  ownsProvider,
  runtimeHeaders,
  resolvedProfile,
  selectBuiltinModels,
  workBuddySource,
  installSettingsCompat,
} from "./profile.ts";
import { WORKBUDDY_PROVIDER, LEGACY_WORKBUDDY_PROVIDER, WORKBUDDY_PROVIDERS, WORKBUDDY_DISPLAY_NAME } from "../shared/provider.ts";
import { WORKBUDDY_API_KEY_ENV, LEGACY_WORKBUDDY_API_KEY_ENV } from "../shared/credentials.ts";

const { credentialRef } = dshCredentials;
const { LlmError } = dshLlm;
const NS = typeof (dshSettings as any).settingsNamespace === "function" ? (dshSettings as any).settingsNamespace("llm-pi-ai") : "llm-pi-ai";
const PROVIDER = WORKBUDDY_PROVIDER;
const LEGACY_PROVIDER = LEGACY_WORKBUDDY_PROVIDER;
const API_KEY_ENV = WORKBUDDY_API_KEY_ENV;
const LEGACY_API_KEY_ENV = LEGACY_WORKBUDDY_API_KEY_ENV;
const DISPLAY_NAME = WORKBUDDY_DISPLAY_NAME;

function assertUsableApiKey(raw: unknown, pkg: string, ref: string): string {
  if (dshLlm.assertUsableApiKey) return dshLlm.assertUsableApiKey(raw as any, pkg, ref);
  const checked = (dshCredentials as any).normalizeApiKey(raw);
  if (checked.ok) return checked.value;
  const problem = checked.reason === "empty" ? "为空" : "包含 HTTP 请求头不支持的字符";
  throw new LlmError(`${pkg}：凭据 ${ref} ${problem}，请重新设置。`, "INVALID_CREDENTIAL");
}

export const __testing = Object.freeze({
  authenticationHeaders,
  workBuddyApiKeyAuth,
  workBuddyRequestOptions,
  workBuddyRequestSummary,
  workBuddySource,
  providerSettings,
  genericProvider,
  modelsFromConfig,
  ownsProvider,
  runtimeHeaders,
  stripUnsupportedReplay,
  normalizeWorkBuddyReplay,
  prepareWorkBuddyOptions,
  selectWorkBuddyModels,
  sessionBindingFor,
});

export { Config };

export const name = "llm-workbuddy";
export const inject = ["llm"];



export function apply(ctx: any, config: any): void {
  const modernSettings = typeof config?.providers?.get === "function";
  const settingsNs = modernSettings ? ctx.fiber?.entry?.options?.id ?? name : NS;
  installWorkBuddyWeb(ctx, settingsNs);
  installWorkBuddyUsage(ctx);
  let current = () => config;
  const requestContext = new AsyncLocalStorage<{ sessionId?: string; headers: Record<string, string> }>();
  let remoteModels: any[] | undefined;
  let generation = 0;
  let memoRaw: any;
  let memoProviders: any;
  let memoGeneration = -1;
  let memoized: Map<string, any> | undefined;
  const loginSessionPromises = new Map();
  let remoteModelsKey: string | undefined;
  const builtins = new Map(builtinProviders().map((provider) => [provider.id, provider]));

  const effectiveConfig = () => {
    const raw = current() ?? {};
    const providers = providerSettings(raw);
    const configured = providers[PROVIDER] ?? providers[LEGACY_PROVIDER];
    return {
      ...raw,
      providers: {
        ...providers,
        [PROVIDER]: configured ?? { apiKeyEnv: API_KEY_ENV },
      },
    };
  };

  const profiles = () => {
    const raw = effectiveConfig();
    const configuredProviders = providerSettings(current());
    if (memoRaw === current() && memoProviders === configuredProviders && memoGeneration === generation && memoized) return memoized;
    const result = new Map();
    for (const [provider, source] of Object.entries(raw.providers) as [string, any][]) {
      if (modernSettings && !WORKBUDDY_PROVIDERS.has(provider)) continue;
      if (!ownsProvider(provider, builtins, source)) continue;
      if (WORKBUDDY_PROVIDERS.has(provider)) {
        const sourceWithAuth = workBuddySource(current(), source);
        const models = selectWorkBuddyModels(remoteModels ?? FALLBACK_MODELS, source.models);
        const configured = new Map((source.models ?? []).flatMap((model: any) =>
          Number.isSafeInteger(model.maxTokens) && model.maxTokens > 0 ? [[model.id, model.maxTokens]] : [],
        ));
        result.set(provider, resolvedProfile(provider, {
          ...sourceWithAuth,
          headers: runtimeHeaders(sourceWithAuth.headers, requestContext),
          displayName: DISPLAY_NAME,
        }, workBuddyProvider(models, provider), configured, requestContext));
        continue;
      }
      const base = builtins.get(provider);
      if (!base) {
        const generic = genericProvider(provider, source);
        if (!generic) continue;
        const configured = new Map((source.models ?? []).flatMap((model: any) =>
          Number.isSafeInteger(model.maxTokens) && model.maxTokens > 0 ? [[model.id, model.maxTokens]] : [],
        ));
        result.set(provider, resolvedProfile(provider, source, generic, configured));
        continue;
      }
      const selected = selectBuiltinModels(base, source.models);
      const configured = new Map((source.models ?? []).flatMap((model: any) =>
        Number.isSafeInteger(model.maxTokens) && model.maxTokens > 0 ? [[model.id, model.maxTokens]] : [],
      ));
      result.set(provider, resolvedProfile(provider, source, selected, configured));
    }
    memoRaw = current();
    memoProviders = configuredProviders;
    memoGeneration = generation;
    memoized = result;
    return result;
  };

  const readSessionRouting = async () => {
    const credentials = ctx.get("credentials");
    const env = launchEnvironmentOf(ctx);
    const ref = credentialRef(WORKBUDDY_SESSION_ROUTING_REF);
    const stored = await credentials?.resolve(ref);
    const value = stored?.value ?? env.get(ref)?.value;
    return value ? parseWorkBuddySessionRouting(value) : createWorkBuddySessionRoutingState();
  };
  let routingBindingQueue = Promise.resolve();
  const persistDefaultSessionBinding = (sessionId: string, fallbackBinding: any) => {
    const task = routingBindingQueue.then(async () => {
      const latest = await readSessionRouting();
      const existing = sessionBindingFor(latest, sessionId);
      if (existing) return existing;
      const binding = latest.lastUsed ?? fallbackBinding;
      if (!binding) return undefined;
      const credentials = ctx.get("credentials");
      if (!credentials) throw new Error("DSH 凭据服务不可用，无法保存会话认证");
      await credentials.set(credentialRef(WORKBUDDY_SESSION_ROUTING_REF), serializeWorkBuddySessionRouting({
        ...latest,
        bindings: { ...latest.bindings, [sessionId]: binding },
      }));
      return binding;
    });
    routingBindingQueue = task.then(() => undefined, () => undefined);
    return task;
  };

  const resolveLoginSession = async (requestedId?: string) => {
    const key = typeof requestedId === "string" && requestedId ? requestedId : "active";
    let promise = loginSessionPromises.get(key);
    if (!promise) {
      promise = (async () => {
        const credentials = ctx.get("credentials");
        const env = launchEnvironmentOf(ctx);
        const sessionsRef = credentialRef(WORKBUDDY_SESSIONS_REF);
        const sessionRefs = [sessionsRef, credentialRef(LEGACY_SESSIONS_REF)];
        let sessionsValue;
        for (const ref of sessionRefs) {
          const storedSessions = await credentials?.resolve(ref);
          sessionsValue = storedSessions?.value ?? env.get(ref)?.value;
          if (sessionsValue) break;
        }
        let store;
        if (sessionsValue) {
          store = parseWorkBuddySessions(sessionsValue);
        } else {
          const legacyRefs = [credentialRef(WORKBUDDY_SESSION_REF), credentialRef(LEGACY_SESSION_REF)];
          let legacyValue;
          for (const ref of legacyRefs) {
            const storedLegacy = await credentials?.resolve(ref);
            legacyValue = storedLegacy?.value ?? env.get(ref)?.value;
            if (legacyValue) break;
          }
          if (!legacyValue) throw new Error("未找到 WorkBuddy 登录凭据");
          store = createWorkBuddySessionStore([parseWorkBuddySession(legacyValue)]);
        }
        const active = typeof requestedId === "string" && requestedId
          ? store.sessions.find((entry) => entry.id === requestedId)
          : activeWorkBuddySession(store);
        if (!active) throw new Error("未找到 WorkBuddy 登录账号");
        let session = active;
        if (sessionNeedsRefresh(session)) {
          const trace = traceContext.getStore();
          const started = Date.now();
          traceEvent(trace, "auth.refresh-start");
          try {
            session = { ...session, ...(await refreshWorkBuddySession(session)), updatedAt: Date.now() };
            traceEvent(trace, "auth.refresh-done", { elapsedMs: Date.now() - started });
          } catch (error) {
            traceEvent(trace, "auth.refresh-error", { elapsedMs: Date.now() - started, ...errorFields(error) });
            throw error;
          }
          const nextStore = {
            ...store,
            sessions: store.sessions.map((entry) => entry.id === session.id ? session : entry),
          };
          await credentials?.set(sessionsRef, serializeWorkBuddySessions(nextStore));
          if (nextStore.activeId === session.id) await credentials?.set(credentialRef(WORKBUDDY_SESSION_REF), serializeWorkBuddySession(session));
        }
        return { ...session, sessionId: active.id, expiresAt: sessionCacheDeadline(session) };
      })().finally(() => {
        loginSessionPromises.delete(key);
      });
      loginSessionPromises.set(key, promise);
    }
    return promise;
  };

  const resolveCredential = async (provider: string, profile: any, context: any = requestContext.getStore()) => {
    context ??= {};
    const ref = profile.apiKeyEnv;
    const routing = WORKBUDDY_PROVIDERS.has(provider) ? await readSessionRouting() : createWorkBuddySessionRoutingState();
    const sessionId = context?.sessionId ? String(context.sessionId) : undefined;
    let binding = sessionBindingFor(routing, sessionId);
    if (WORKBUDDY_PROVIDERS.has(provider) && routing.enabled && sessionId && !binding) {
      let fallbackBinding;
      if (!routing.lastUsed) {
        if (ref) fallbackBinding = { mode: "api-key", apiKeyRef: ref };
        else {
          try {
            const active = await resolveLoginSession();
            fallbackBinding = { mode: "token", accountId: active.sessionId };
          } catch (error) {
            throw new LlmError(`${name}: 没有可用于当前会话的默认 WorkBuddy 凭证`, "MISSING_CREDENTIAL", { cause: error });
          }
        }
      }
      try {
        binding = await persistDefaultSessionBinding(sessionId, fallbackBinding);
      } catch (error) {
        throw new LlmError(`${name}: 无法保存当前会话的 WorkBuddy 凭证绑定`, "MISSING_CREDENTIAL", { cause: error });
      }
      if (!binding) throw new LlmError(`${name}: 没有可用于当前会话的默认 WorkBuddy 凭证`, "MISSING_CREDENTIAL");
    }
    if (WORKBUDDY_PROVIDERS.has(provider) && binding?.mode === "token") {
      let session;
      try {
        session = await resolveLoginSession(binding.accountId);
      } catch (error) {
        throw new LlmError(`${name}: 当前会话绑定的 WorkBuddy 登录账号不可用`, "MISSING_CREDENTIAL", { cause: error });
      }
      context.headers = {
        ...(session.account.userId ? { "X-User-Id": session.account.userId } : {}),
        ...(session.account.enterpriseId ? { "X-Enterprise-Id": session.account.enterpriseId, "X-Tenant-Id": session.account.enterpriseId } : {}),
        ...(session.auth.domain ? { "X-Domain": session.auth.domain } : {}),
      };
      return { value: assertUsableApiKey(session.auth.accessToken, name, "WorkBuddy login session"), kind: "bearer", sessionId: session.sessionId };
    }
    if (WORKBUDDY_PROVIDERS.has(provider) && binding?.mode === "api-key") {
      const bindingRef = binding.apiKeyRef;
      if (!bindingRef) throw new LlmError(`${name}: 当前会话绑定的 API Key 引用无效`, "MISSING_CREDENTIAL");
      const stored = await ctx.get("credentials")?.resolve(credentialRef(bindingRef));
      const value = stored?.value ?? launchEnvironmentOf(ctx).get(credentialRef(bindingRef))?.value;
      if (value) return { value: assertUsableApiKey(value, name, bindingRef), kind: "api-key", ref: bindingRef };
      throw new LlmError(`${name}: 当前会话绑定的 API Key 不可用`, "MISSING_CREDENTIAL");
    }
    if (!ref && WORKBUDDY_PROVIDERS.has(provider)) {
      let session;
      try {
        session = await resolveLoginSession();
      } catch (error) {
        throw new LlmError(`${name}: 未找到可用的 WorkBuddy 登录令牌，请运行 dsh-llm-workbuddy login`, "MISSING_CREDENTIAL", { cause: error });
      }
      context.headers = {
        ...(session.account.userId ? { "X-User-Id": session.account.userId } : {}),
        ...(session.account.enterpriseId ? { "X-Enterprise-Id": session.account.enterpriseId, "X-Tenant-Id": session.account.enterpriseId } : {}),
        ...(session.auth.domain ? { "X-Domain": session.auth.domain } : {}),
      };
      return { value: assertUsableApiKey(session.auth.accessToken, name, "WorkBuddy login session"), kind: "bearer", sessionId: session.sessionId };
    }
    if (!ref) return { value: undefined, kind: "none" };
    const stored = await ctx.get("credentials")?.resolve(ref);
    let value = stored?.value ?? launchEnvironmentOf(ctx).get(ref)?.value;
    if (!value && ref === API_KEY_ENV) {
      const legacyRef = credentialRef(LEGACY_API_KEY_ENV);
      const legacyStored = await ctx.get("credentials")?.resolve(legacyRef);
      value = legacyStored?.value ?? launchEnvironmentOf(ctx).get(legacyRef)?.value;
    }
    if (value) return { value: assertUsableApiKey(value, name, ref), kind: "api-key", ref };
    throw new LlmError(`${name}: Provider "${provider}" 缺少 API Key，请在 WebUI 的模型设置中填写`, "MISSING_CREDENTIAL");
  };

  const resolveApiKey = async (provider: string, profile: any) => {
    const trace = WORKBUDDY_PROVIDERS.has(provider) ? traceContext.getStore() : undefined;
    const started = Date.now();
    traceEvent(trace, "auth.start");
    try {
      const credential = await resolveCredential(provider, profile);
      const context = requestContext.getStore();
      if (WORKBUDDY_PROVIDERS.has(provider) && credential.kind === "api-key" && context) {
        context.headers["X-API-Key"] = credential.value as string;
      }
      traceEvent(trace, "auth.done", { elapsedMs: Date.now() - started, mode: credential.kind });
      return credential.value;
    } catch (error) {
      traceEvent(trace, "auth.error", { elapsedMs: Date.now() - started, ...errorFields(error) });
      throw error;
    }
  };

  const adapter: any = new PiAiAdapter({
    profiles,
    resolveApiKey,
    resolveAttachments: () => ctx.get("attachments"),
  } as any);
  const refreshPromises = new Map();
  const refreshWorkBuddyModels = async (provider: string, signal?: AbortSignal) => {
    const profile = profiles().get(provider);
    const credential = await resolveCredential(provider, profile);
    const cacheKey = credential.kind === "bearer" ? `token:${credential.sessionId ?? "active"}` : `api:${credential.ref ?? API_KEY_ENV}`;
    if (remoteModels && remoteModelsKey === cacheKey) return;
    let pending = refreshPromises.get(cacheKey);
    if (!pending) {
      pending = (async () => {
        remoteModels = await fetchWorkBuddyModels(credential, signal);
        remoteModelsKey = cacheKey;
        generation += 1;
      })().finally(() => refreshPromises.delete(cacheKey));
      refreshPromises.set(cacheKey, pending);
    }
    return pending;
  };
  const ensureWorkBuddyModel = async (provider: string, model: string, signal?: AbortSignal) => {
    if (!WORKBUDDY_PROVIDERS.has(provider)) return;
    if (profiles().get(provider)?.piProvider.getModels().some((entry: any) => entry.id === model)) return;
    await refreshWorkBuddyModels(provider, signal);
  };
  const sessionScopedStream = (stream: (options: any) => any, options: any): any => {
    const context = newTraceContext(options?.sessionId === undefined ? undefined : String(options.sessionId));
    const run = (action: () => any): any => traceContext.run(context, () => requestContext.run(context, action));
    const source = run(() => stream(options));
    const iterator = source[Symbol.asyncIterator]();
    return {
      [Symbol.asyncIterator]() { return this; },
      async next(value: any) {
        const result = await run(() => iterator.next(value));
        const chunk = result.value;
        if (context.modelRateLimited && chunk?.type === "finish" && chunk.reason?.kind === "error") {
          return { ...result, value: { ...chunk, reason: { ...chunk.reason, failure: { ...chunk.reason.failure, code: "WORKBUDDY_MODEL_RATE_LIMIT" } } } };
        }
        return result;
      },
      return(value: any) { return run(() => iterator.return?.(value) ?? Promise.resolve({ done: true, value })); },
      throw(error: any) { return run(() => iterator.throw?.(error) ?? Promise.reject(error)); },
    };
  };
  const adapterStream = adapter.stream.bind(adapter);
  const legacyAdapter = typeof adapter.prepareCall !== "function";
  const invokeAdapterStream = (options: any): any => adapterStream(prepareWorkBuddyOptions(options, legacyAdapter));
  adapter.stream = (options: any): any => sessionScopedStream(invokeAdapterStream, options);
  // `prepareCall` was added after the DSH rc.6 adapter. Keep the direct
  // `stream` path working on older hosts while wrapping prepared calls on
  // newer hosts, whose runtime dispatches through the returned stream handle.
  if (!legacyAdapter) {
    const adapterPrepareCall = adapter.prepareCall.bind(adapter);
    adapter.prepareCall = async (...args: any[]) => {
      await ensureWorkBuddyModel(args[0], args[1], args[2]);
      const prepared = await adapterPrepareCall(...args);
      return {
        ...prepared,
        stream: (options: any) => sessionScopedStream((preparedOptions: any) => prepared.stream(prepareWorkBuddyOptions(preparedOptions, false)), options),
      };
    };
  } else {
    // DSH 0.1.5 calls prepareCall unconditionally, while the rc.6 pi-ai
    // adapter shipped without it. Keep that older adapter usable by exposing
    // the same prepared-call shape from its existing methods.
    adapter.prepareCall = async (provider: string, model: string, signal?: AbortSignal) => ({
      model: await adapter.resolveModel(provider, model, signal),
      stream: (options: any) => sessionScopedStream(invokeAdapterStream, options),
    });
  }
  const resolveModel = adapter.resolveModel.bind(adapter);
  adapter.resolveModel = async (provider: string, model: string, signal?: AbortSignal): Promise<any> => {
    await ensureWorkBuddyModel(provider, model, signal);
    const resolved = await resolveModel(provider, model, signal);
    if (!WORKBUDDY_PROVIDERS.has(provider) || !resolved.reasoning) return resolved;
    const configured = profiles().get(provider)?.piProvider.getModels().find((entry: any) => entry.id === model);
    const effort = configured?.defaultReasoningEffort;
    if (!effort || !resolved.reasoning.efforts.some((entry: any) => entry.id === effort)) return resolved;
    return { ...resolved, reasoning: { ...resolved.reasoning, defaultEffort: effort } };
  };
  const listModels = adapter.listModels.bind(adapter);
  adapter.listModels = async (provider: string): Promise<any> => {
    if (WORKBUDDY_PROVIDERS.has(provider)) {
      try {
        await refreshWorkBuddyModels(provider);
      } catch {
        // Keep the built-in catalog available while the key or network is absent.
      }
    }
    return listModels(provider);
  };

  const workBuddyDirectory = () => [{
    provider: PROVIDER,
    displayName: DISPLAY_NAME,
    settingsNs,
    settingsPath: ["providers", PROVIDER],
    declared: false,
  }];
  const directoryEntries = () => modernSettings ? workBuddyDirectory() : [...workBuddyDirectory(), ...[...builtins.values()].flatMap((provider) => provider.auth?.apiKey ? [{
    provider: provider.id,
    displayName: provider.name,
    settingsNs,
    settingsPath: ["providers", provider.id],
    declared: false,
  }] : []), ...Object.entries(effectiveConfig().providers ?? {}).flatMap(([provider, source]: [string, any]) => {
    if (WORKBUDDY_PROVIDERS.has(provider) || builtins.has(provider) || !genericProvider(provider, source)) return [];
    return [{
      provider,
      displayName: source.displayName ?? provider,
      settingsNs,
      settingsPath: ["providers", provider],
      declared: true,
    }];
  })];

  let directory = ctx.llm.registerConfigurableProviders(directoryEntries());
  let registration = ctx.llm.registerAdapter([...profiles().keys()], adapter);

  ctx.llm.registerModelDiscovery(settingsNs, async (request: any, signal?: AbortSignal) => {
    const discoverySignal = signal ?? request.signal;
    if (WORKBUDDY_PROVIDERS.has(request.provider)) {
      const profile = profiles().get(request.provider);
      const credential: any = request.apiKey
        ? { value: request.apiKey, kind: "api-key", ref: API_KEY_ENV }
        : await resolveCredential(request.provider, profile);
      remoteModels = await fetchWorkBuddyModels(credential, discoverySignal);
      remoteModelsKey = credential.kind === "bearer" ? `token:${credential.sessionId ?? "active"}` : `api:${credential.ref ?? API_KEY_ENV}`;
      generation += 1;
      return remoteModels.map((model) => ({
        id: model.id,
        name: model.name,
        contextWindow: model.contextWindow,
        maxTokens: model.maxTokens,
      }));
    }
    const provider = builtins.get(request.provider);
    if (!provider) return probeEndpoint({ ...request, signal: discoverySignal }, { profiles, resolveCredential });
    return provider.getModels().map((model) => ({
      id: model.id,
      name: model.name,
      contextWindow: model.contextWindow,
      maxTokens: model.maxTokens,
    }));
  });

  // Keep WorkBuddy out of the settings base layer so it appears in WebUI's
  // "Add provider" dropdown. The runtime profile above still exists as the
  // built-in implementation; selecting it only persists the credential ref.
  const refreshRegistrations = () => {
    memoRaw = undefined;
    const providers = profiles();
    registration.replace([...providers.keys()]);
    directory.replace(directoryEntries());
  };
  if (modernSettings) ctx.on("loader/volatile-update", refreshRegistrations);
  installSettingsCompat(ctx, settingsNs, Config, config ?? { providers: {} }, {
    setSource(source: any) {
      current = source;
    },
    onChange() {
      refreshRegistrations();
    },
  });
}
