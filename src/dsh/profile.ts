import * as dshCredentials from "@deepseek-ai/dsh-credentials";
import * as dshLlm from "@deepseek-ai/dsh-llm";
import { genericProvider } from "../providers/generic.ts";
import { isWorkBuddyProvider, WORKBUDDY_PROVIDER_PATTERN, WORKBUDDY_PROVIDER, LEGACY_WORKBUDDY_PROVIDER } from "../shared/provider.ts";
import { WORKBUDDY_API_KEY_ENV } from "../shared/credentials.ts";
import * as dshSettings from "@deepseek-ai/dsh-settings";

const { credentialRef } = dshCredentials;
const { resolveRetryPolicy } = dshLlm;
const name = "llm-workbuddy";
const STREAM_IDLE_TIMEOUT_MS = 300_000;

export function resolvedProfile(provider: string, source: any, piProvider: any, configuredMaxTokens = new Map(), requestContext?: any): any {
  const apiKeyEnv = source.apiKeyEnv === undefined ? undefined : credentialRef(source.apiKeyEnv);
  return {
    ...source,
    headers: runtimeHeaders(source.headers, requestContext),
    provider,
    displayName: source.displayName ?? piProvider.name ?? provider,
    // dsh-llm-pi-ai reads this map for every exact model during catalog
    // resolution. WorkBuddy profiles have no per-model validation failures
    // here, but must still provide the empty map for the shared adapter API.
    modelErrors: new Map(),
    ...(apiKeyEnv === undefined ? {} : { apiKeyEnv }),
    streamIdleTimeoutMs: source.streamIdleTimeoutMs ?? STREAM_IDLE_TIMEOUT_MS,
    retryPolicy: (resolveRetryPolicy as any)(source.retryPolicy, `${name}: provider "${provider}" retryPolicy`),
    configuredMaxTokens,
    piProvider,
  };
}

export function selectBuiltinModels(base: any, entries: any[]) {
  if (!Array.isArray(entries) || entries.length === 0) return base;
  const byId = new Map(base.getModels().map((model: any) => [model.id, model]));
  const selected = entries.flatMap((entry) => {
    const model: any = byId.get(entry.id);
    if (!model) return [];
    return [{
      ...model,
      ...(entry.name ? { name: entry.name } : {}),
      ...(entry.contextWindow ? { contextWindow: entry.contextWindow } : {}),
      ...(entry.maxTokens ? { maxTokens: entry.maxTokens } : {}),
      ...(Array.isArray(entry.input) && entry.input.length ? { input: [...entry.input] } : {}),
    }];
  });
  return { ...base, getModels: () => selected };
}

export function ownsProvider(provider: string, builtins: Map<string, any>, source: any): boolean {
  return isWorkBuddyProvider(provider) || builtins.has(provider) || genericProvider(provider, source) !== undefined;
}

export function runtimeHeaders(headers: Record<string, string> | undefined, requestContext: any): Record<string, string> {
  const base = { ...(headers ?? {}) };
  if (!requestContext) return base;
  return new Proxy(base as any, {
    ownKeys(target) {
      const extra = requestContext.getStore()?.headers ?? {};
      return [...new Set([...Reflect.ownKeys(target), ...Reflect.ownKeys(extra)])];
    },
    getOwnPropertyDescriptor(target, property) {
      const extra = requestContext.getStore()?.headers ?? {};
      if (!Reflect.has(target, property) && !Reflect.has(extra, property)) return undefined;
      return { configurable: true, enumerable: true, writable: true, value: (this as any).get(target, property) };
    },
    get(target, property, receiver) {
      const extra = requestContext.getStore()?.headers ?? {};
      return Reflect.has(extra, property) ? extra[property] : Reflect.get(target, property, receiver);
    },
  });
}

export function workBuddySource(config: any, source: any) {
  const providers = providerSettings(config);
  return Object.hasOwn(providers, WORKBUDDY_PROVIDER) || Object.hasOwn(providers, LEGACY_WORKBUDDY_PROVIDER)
    ? source
    : { ...source, apiKeyEnv: source.apiKeyEnv ?? WORKBUDDY_API_KEY_ENV };
}

export function providerSettings(config: any): Record<string, any> {
  return typeof config?.providers?.get === "function" ? config.providers.get() : config?.providers ?? {};
}

// Cross-version DSH settings compatibility. Kept at the DSH seam, not in domain logic.
export function installSettingsCompat(ctx: any, ns: string, schema: any, entry: any, hooks: any): any {
  if (typeof entry?.providers?.get === "function") {
    return ctx.inject(["settings"], (child: any) => {
      child.effect(() => child.settings.configure({ auto: false }, ctx.fiber));
    });
  }
  if (typeof (dshSettings as any).installSettingsSection === "function") {
    return (dshSettings as any).installSettingsSection(ctx, ns, schema, entry, hooks);
  }
  return ctx.inject(["settings"], (settingsCtx: any) => {
    if (!settingsCtx.settings || typeof settingsCtx.settings.installSection !== "function") {
      throw new Error(`${name}: DSH settings service does not provide installSection`);
    }
    return settingsCtx.settings.installSection(ctx, ns, schema, entry, hooks);
  });
}

export { WORKBUDDY_PROVIDER_PATTERN };
