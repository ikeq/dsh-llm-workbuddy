import { credentialRef } from "@deepseek-ai/dsh-credentials";
import {
  WORKBUDDY_API_KEYS_REF,
  WORKBUDDY_SESSION_REF,
  WORKBUDDY_SESSIONS_REF,
  WORKBUDDY_SESSION_ROUTING_REF,
  LEGACY_API_KEYS_REF,
  LEGACY_SESSION_REF,
  LEGACY_SESSIONS_REF,
} from "../shared/credentials.ts";
import { WORKBUDDY_PROVIDER, LEGACY_WORKBUDDY_PROVIDER } from "../shared/provider.ts";
import { WORKBUDDY_API_KEY_ENV, LEGACY_WORKBUDDY_API_KEY_ENV } from "../shared/credentials.ts";
import {
  activeWorkBuddySession,
  refreshWorkBuddySession,
  sessionNeedsRefresh,
  createWorkBuddyApiKeyStore,
  createWorkBuddySessionRoutingState,
  createWorkBuddySessionStore,
  parseWorkBuddyApiKeys,
  parseWorkBuddySession,
  parseWorkBuddySessions,
  parseWorkBuddySessionRouting,
  serializeWorkBuddyApiKeys,
  serializeWorkBuddySession,
  serializeWorkBuddySessions,
  serializeWorkBuddySessionRouting,
  workBuddyApiKeyEntries,
  workBuddySessionAccounts,
  type SessionBinding,
  type SessionRoutingState,
  type WorkBuddySessionStore,
} from "./auth.ts";

// The credential module is the one authority for which accounts, keys and
// session bindings exist and which one a Session will actually use. Routes
// present these facts; they do not re-derive them.
export function credentialStore(credentials: any) {
  return {
    async read(keys: string[]): Promise<string | undefined> {
      for (const key of keys) {
        const stored = await credentials?.resolve(credentialRef(key));
        if (stored?.value) return stored.value;
      }
      return undefined;
    },
    async write(key: string, value: string): Promise<void> {
      await credentials.set(credentialRef(key), value);
    },
    async remove(...keys: string[]): Promise<void> {
      for (const key of keys) await credentials.unset(credentialRef(key));
    },
  };
}

export async function readApiKeyStore(credentials: any): Promise<any> {
  const stored = await credentialStore(credentials).read([WORKBUDDY_API_KEYS_REF, LEGACY_API_KEYS_REF]);
  return stored ? parseWorkBuddyApiKeys(stored) : createWorkBuddyApiKeyStore();
}

export async function writeApiKeyStore(credentials: any, store: any): Promise<void> {
  const normalized = createWorkBuddyApiKeyStore(store?.entries ?? [], store?.activeId);
  const keys = credentialStore(credentials);
  if (normalized.entries.length === 0) {
    await keys.remove(WORKBUDDY_API_KEYS_REF, LEGACY_API_KEYS_REF);
    return;
  }
  await keys.write(WORKBUDDY_API_KEYS_REF, serializeWorkBuddyApiKeys(normalized));
  await keys.remove(LEGACY_API_KEYS_REF);
}

export async function readSessionStore(credentials: any): Promise<WorkBuddySessionStore> {
  const keys = credentialStore(credentials);
  const stored = await keys.read([WORKBUDDY_SESSIONS_REF, LEGACY_SESSIONS_REF]);
  if (stored) return parseWorkBuddySessions(stored);
  const legacy = await keys.read([WORKBUDDY_SESSION_REF, LEGACY_SESSION_REF]);
  if (legacy) return createWorkBuddySessionStore([parseWorkBuddySession(legacy)]);
  return createWorkBuddySessionStore();
}

export async function writeSessionStore(credentials: any, store: WorkBuddySessionStore): Promise<void> {
  const active = activeWorkBuddySession(store);
  const keys = credentialStore(credentials);
  if (!active) {
    await keys.remove(WORKBUDDY_SESSIONS_REF, WORKBUDDY_SESSION_REF, LEGACY_SESSIONS_REF, LEGACY_SESSION_REF);
    return;
  }
  await keys.write(WORKBUDDY_SESSIONS_REF, serializeWorkBuddySessions(store));
  // Keep the old single-session reference as a compatibility pointer for older plugin versions.
  await keys.write(WORKBUDDY_SESSION_REF, serializeWorkBuddySession(active));
  await keys.remove(LEGACY_SESSIONS_REF, LEGACY_SESSION_REF);
}

export async function readSessionRouting(credentials: any): Promise<SessionRoutingState> {
  const value = await credentialStore(credentials).read([WORKBUDDY_SESSION_ROUTING_REF]);
  return value ? parseWorkBuddySessionRouting(value) : createWorkBuddySessionRoutingState();
}

export async function writeSessionRouting(credentials: any, state: SessionRoutingState): Promise<void> {
  await credentialStore(credentials).write(WORKBUDDY_SESSION_ROUTING_REF, serializeWorkBuddySessionRouting(state));
}

export function sessionIdOf(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function sessionBindingFor(routing: SessionRoutingState | undefined, sessionId: unknown): SessionBinding | undefined {
  if (!routing?.enabled) return undefined;
  const id = sessionIdOf(sessionId);
  return id && Object.hasOwn(routing.bindings, id) ? routing.bindings[id] : undefined;
}

export async function clearSessionBindings(credentials: any, predicate: (binding: SessionBinding) => boolean): Promise<void> {
  const state = await readSessionRouting(credentials);
  const bindings: Record<string, SessionBinding> = {};
  for (const [sessionId, binding] of Object.entries(state.bindings)) {
    if (!predicate(binding)) bindings[sessionId] = binding;
  }
  const clearRecent = state.lastUsed && predicate(state.lastUsed);
  if (clearRecent || Object.keys(bindings).length !== Object.keys(state.bindings).length) {
    await writeSessionRouting(credentials, {
      ...state,
      bindings,
      ...(clearRecent ? { lastUsed: undefined } : {}),
    });
  }
}

const ENV_SOURCES = new Set(["env", "user-env", "project-env"]);

export function authenticationMode(config: any): "api-key" | "token" {
  const profile = config?.providers?.[WORKBUDDY_PROVIDER] ?? config?.providers?.[LEGACY_WORKBUDDY_PROVIDER];
  return profile && profile.apiKeyEnv === undefined ? "token" : "api-key";
}

export function configuredApiKeyRef(settings: any): string {
  const providers = settings.get("llm-pi-ai")?.providers ?? {};
  return providers[WORKBUDDY_PROVIDER]?.apiKeyEnv ?? providers[LEGACY_WORKBUDDY_PROVIDER]?.apiKeyEnv ?? WORKBUDDY_API_KEY_ENV;
}

export function maskApiKey(value: unknown): string {
  const text = typeof value === "string" ? value : "";
  return text.length > 4 ? `••••${text.slice(-4)}` : text ? "••••" : "";
}

export function textLabel(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export async function currentApiKeyState(webCtx: any, settings: any) {
  const store = await readApiKeyStore(webCtx.credentials);
  const apiMode = authenticationMode(settings.get("llm-pi-ai")) === "api-key";
  const ref = apiMode ? configuredApiKeyRef(settings) : undefined;
  const items: any[] = [];
  const seenRefs = new Set<string>();
  for (const envRef of [WORKBUDDY_API_KEY_ENV, LEGACY_WORKBUDDY_API_KEY_ENV]) {
    const environment = await webCtx.credentials.resolve(credentialRef(envRef));
    if (environment?.value) {
      items.push({
        id: `env:${envRef}`,
        kind: "environment",
        label: `环境变量 ${envRef}`,
        ref: envRef,
        configured: true,
        masked: maskApiKey(environment.value),
        source: environment.source,
      });
      seenRefs.add(envRef);
    }
  }
  for (const entry of workBuddyApiKeyEntries(store)) {
    if (seenRefs.has(entry.ref)) continue;
    const resolved = await webCtx.credentials.resolve(credentialRef(entry.ref));
    items.push({
      ...entry,
      kind: "dsh",
      configured: Boolean(resolved?.value),
      ...(resolved?.value ? { masked: maskApiKey(resolved.value), source: resolved.source } : {}),
    });
    seenRefs.add(entry.ref);
  }
  if (ref && !seenRefs.has(ref)) {
    const resolved = await webCtx.credentials.resolve(credentialRef(ref));
    if (resolved?.value) {
      items.push({
        id: `dsh:${ref}`,
        kind: ENV_SOURCES.has(resolved.source) ? "environment" : "dsh",
        label: ENV_SOURCES.has(resolved.source) ? `环境变量 ${ref}` : "DSH 默认 API Key",
        ref,
        configured: true,
        masked: maskApiKey(resolved.value),
        source: resolved.source,
      });
    }
  }
  const configured = apiMode
    ? items.find((item) => item.ref === ref)
      ?? (ref === WORKBUDDY_API_KEY_ENV ? items.find((item) => item.ref === LEGACY_WORKBUDDY_API_KEY_ENV) : undefined)
    : undefined;
  const active = configured ?? items.find((item) => item.id === store.activeId) ?? items[0];
  return {
    apiKeys: items,
    activeApiKeyId: active?.id ?? null,
    apiKeyConfigured: Boolean(configured?.configured),
  };
}

export async function resolveSession(webCtx: any, accountId: string | undefined, sessionId?: string): Promise<any> {
  const store = await readSessionStore(webCtx.credentials);
  const routing = await readSessionRouting(webCtx.credentials);
  const binding = sessionBindingFor(routing, sessionId);
  const boundAccountId = binding?.mode === "token" ? binding.accountId : undefined;
  const requestedId = typeof accountId === "string" && accountId ? accountId : boundAccountId ?? store.activeId;
  const found = requestedId ? store.sessions.find((entry) => entry.id === requestedId) : activeWorkBuddySession(store);
  if (!found) throw new Error("没有找到该 WorkBuddy 登录账号");
  if (boundAccountId && found.id !== boundAccountId) throw new Error("当前会话绑定的 WorkBuddy 登录账号不存在");
  let session: any = found;
  if (sessionNeedsRefresh(found)) {
    session = { ...found, ...(await refreshWorkBuddySession(found)), updatedAt: Date.now() };
    const latest = await readSessionStore(webCtx.credentials);
    if (!latest.sessions.some((entry) => entry.id === session.id)) throw new Error("该 WorkBuddy 账号已删除");
    const nextStore = {
      ...latest,
      sessions: latest.sessions.map((entry) => entry.id === session.id ? session : entry),
    };
    await writeSessionStore(webCtx.credentials, nextStore);
  }
  return session;
}


export interface CredentialView {
  apiKeys: any[];
  activeApiKeyId: string | null;
  apiKeyConfigured: boolean;
}

/** Build a credential view without exposing secret values. */
export function currentStateView(
  store: any,
  routing: SessionRoutingState,
  apiKeys: CredentialView,
  globalMode: "api-key" | "token",
  sessionId: string | undefined,
) {
  const active: any = activeWorkBuddySession(store);
  const sessionBinding = routing.enabled && sessionId ? routing.bindings[sessionId] : undefined;
  const recentBinding = routing.enabled ? routing.lastUsed : undefined;
  const exactAccount = sessionBinding?.mode === "token" ? store.sessions.find((entry: any) => entry.id === sessionBinding.accountId) : undefined;
  const exactApiKey = sessionBinding?.mode === "api-key" ? apiKeys.apiKeys.find((entry: any) => entry.ref === sessionBinding.apiKeyRef) : undefined;
  const recentAccount = recentBinding?.mode === "token" ? store.sessions.find((entry: any) => entry.id === recentBinding.accountId) : undefined;
  const recentApiKey = recentBinding?.mode === "api-key" ? apiKeys.apiKeys.find((entry: any) => entry.ref === recentBinding.apiKeyRef) : undefined;
  const sessionBindingValid = !sessionBinding || (sessionBinding.mode === "token" ? Boolean(exactAccount) : Boolean(exactApiKey?.configured));
  const recentBindingValid = !recentBinding || (recentBinding.mode === "token" ? Boolean(recentAccount) : Boolean(recentApiKey?.configured));
  const effectiveBinding = sessionBinding;
  const suggestedBinding = !sessionBinding && recentBindingValid ? recentBinding : undefined;
  // Unbound Sessions display the new-Session default, but runtime auth only
  // becomes exact after the first model call persists it for that Session.
  const displayedBinding = effectiveBinding ?? suggestedBinding;
  const boundAccount = displayedBinding?.mode === "token" ? (effectiveBinding ? exactAccount : recentAccount) : undefined;
  const boundApiKey = displayedBinding?.mode === "api-key" ? (effectiveBinding ? exactApiKey : recentApiKey) : undefined;
  const mode = displayedBinding?.mode ?? globalMode;
  return {
    ok: true,
    mode,
    globalMode,
    routingEnabled: routing.enabled,
    sessionId: sessionId ?? null,
    sessionBinding: sessionBinding ?? null,
    sessionBindingValid,
    lastUsedBinding: recentBinding ?? null,
    lastUsedBindingValid: recentBindingValid,
    effectiveBinding: effectiveBinding ?? null,
    suggestedBinding: suggestedBinding ?? null,
    suggestedAccountId: suggestedBinding?.mode === "token" ? recentAccount?.id ?? null : null,
    suggestedApiKeyId: suggestedBinding?.mode === "api-key" ? recentApiKey?.id ?? null : null,
    authenticated: displayedBinding
      ? displayedBinding.mode === "token" ? Boolean(boundAccount) : Boolean(boundApiKey?.configured)
      : globalMode === "token" ? active !== undefined : apiKeys.apiKeyConfigured,
    activeAccountId: displayedBinding?.mode === "token" ? boundAccount?.id ?? null : active?.id ?? null,
    globalActiveAccountId: active?.id ?? null,
    accounts: workBuddySessionAccounts(store),
    ...apiKeys,
    activeApiKeyId: displayedBinding?.mode === "api-key" ? boundApiKey?.id ?? null : apiKeys.activeApiKeyId,
    globalActiveApiKeyId: apiKeys.activeApiKeyId,
    apiKeyConfigured: mode === "api-key" && (displayedBinding?.mode === "api-key" ? Boolean(boundApiKey?.configured) : apiKeys.apiKeyConfigured),
  };
}
