import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

import {
  WORKBUDDY_SESSION_REF,
  WORKBUDDY_SESSIONS_REF,
  WORKBUDDY_SESSION_ROUTING_REF,
  WORKBUDDY_API_KEYS_REF,
  LEGACY_SESSION_REF,
  LEGACY_SESSIONS_REF,
  LEGACY_API_KEYS_REF,
} from "../shared/credentials.ts";
export {
  WORKBUDDY_SESSION_REF,
  WORKBUDDY_SESSIONS_REF,
  WORKBUDDY_SESSION_ROUTING_REF,
  WORKBUDDY_API_KEYS_REF,
  LEGACY_SESSION_REF,
  LEGACY_SESSIONS_REF,
  LEGACY_API_KEYS_REF,
};

export interface CredentialStore {
  resolve(ref: unknown): Promise<{ value?: string; source?: string } | undefined> | { value?: string; source?: string } | undefined;
  set(ref: unknown, value: string): Promise<void> | void;
  unset(ref: unknown): Promise<void> | void;
}

export interface CredentialEnvironment {
  get(ref: unknown): { value?: string; source?: string } | undefined;
}

export type AuthMode = "api-key" | "token";

export interface SessionBinding {
  mode: AuthMode;
  accountId?: string;
  apiKeyRef?: string;
}

export interface SessionRoutingState {
  version: number;
  enabled: boolean;
  bindings: Record<string, SessionBinding>;
  lastUsed?: SessionBinding;
}

export interface WorkBuddyAccount {
  userId?: string;
  enterpriseId?: string;
  email?: string;
  uin?: string;
  type?: string;
  displayName?: string;
  [key: string]: unknown;
}

export interface WorkBuddyAuth {
  accessToken: string;
  refreshToken: string;
  expiresAt?: number;
  refreshExpiresAt?: number;
  domain?: string;
  [key: string]: unknown;
}

export interface WorkBuddySession {
  id: string;
  label: string;
  createdAt: number;
  updatedAt: number;
  auth: WorkBuddyAuth;
  account: WorkBuddyAccount;
}

export interface WorkBuddySessionStore {
  version: number;
  activeId?: string;
  sessions: WorkBuddySession[];
}

export interface ApiKeyEntry {
  id: string;
  ref: string;
  label: string;
  createdAt: number;
  updatedAt: number;
}

export interface WorkBuddyApiKeyStore {
  version: number;
  activeId?: string | null;
  entries: ApiKeyEntry[];
}

function normalizeWorkBuddySessionBinding(input: unknown): SessionBinding | undefined {
  if (!input || typeof input !== "object") return undefined;
  const binding = input as Partial<SessionBinding>;
  if (binding.mode === "token" && typeof binding.accountId === "string" && binding.accountId.trim()) {
    return { mode: "token", accountId: binding.accountId.trim() };
  }
  if (binding.mode === "api-key" && typeof binding.apiKeyRef === "string" && binding.apiKeyRef.trim()) {
    return { mode: "api-key", apiKeyRef: binding.apiKeyRef.trim() };
  }
  return undefined;
}

export function createWorkBuddySessionRoutingState(enabled = false, bindings: Record<string, SessionBinding> = {}, lastUsed?: SessionBinding): SessionRoutingState {
  const normalized: Record<string, SessionBinding> = {};
  if (bindings && typeof bindings === "object" && !Array.isArray(bindings)) {
    for (const [sessionId, binding] of Object.entries(bindings)) {
      if (typeof sessionId !== "string" || !sessionId.trim() || !binding || typeof binding !== "object") continue;
      const value = normalizeWorkBuddySessionBinding(binding);
      if (value) normalized[sessionId] = value;
    }
  }
  const recent = normalizeWorkBuddySessionBinding(lastUsed);
  return {
    version: 1,
    enabled: enabled === true,
    bindings: normalized,
    ...(recent ? { lastUsed: recent } : {}),
  };
}

export function serializeWorkBuddySessionRouting(state: any): string {
  return JSON.stringify(createWorkBuddySessionRoutingState(state?.enabled, state?.bindings, state?.lastUsed));
}

export function parseWorkBuddySessionRouting(value: string): SessionRoutingState {
  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch (error) {
    throw new Error("WorkBuddy 会话级认证配置已损坏，请重新设置", { cause: error });
  }
  return createWorkBuddySessionRoutingState(parsed?.enabled, parsed?.bindings, parsed?.lastUsed);
}

const BASE_URL = "https://copilot.tencent.com/v2/plugin";
export const CODEBUDDY_CLIENT_VERSION = "2.184.0";
export function codeBuddyHeaders(input?: HeadersInit): Record<string, string> {
  const headers = new Headers(input);
  for (const key of [...headers.keys()]) {
    if (key.startsWith("x-stainless-")) headers.delete(key);
  }
  for (const [key, value] of Object.entries({
    "user-agent": `CLI/${CODEBUDDY_CLIENT_VERSION} CodeBuddy/${CODEBUDDY_CLIENT_VERSION}`,
    "x-product": "SaaS",
    "x-ide-type": "CLI",
    "x-ide-name": "CodeBuddy",
    "x-ide-version": CODEBUDDY_CLIENT_VERSION,
  })) headers.set(key, value);
  const userId = headers.get("x-user-id");
  if (userId) headers.set("x-wb-uid", userId);
  return Object.fromEntries(headers);
}
const REQUEST_HEADERS = {
  accept: "application/json",
  "content-type": "application/json",
  ...codeBuddyHeaders(),
};
const NO_ACCOUNT_HEADERS = {
  "X-No-Authorization": "true",
  "X-No-User-Id": "true",
  "X-No-Enterprise-Id": "true",
  "X-No-Department-Info": "true",
};
const NO_ID_HEADERS = {
  "X-No-User-Id": "true",
  "X-No-Enterprise-Id": "true",
  "X-No-Department-Info": "true",
};

function calculateExpiresAt(auth: any, now = Date.now()): WorkBuddyAuth {
  const result: any = { ...auth };
  if (!result.expiresAt && Number.isFinite(result.expiresIn)) result.expiresAt = now + result.expiresIn * 1000;
  if (!result.refreshExpiresAt && Number.isFinite(result.refreshExpiresIn)) result.refreshExpiresAt = now + result.refreshExpiresIn * 1000;
  return result;
}

async function responseBody(response: Response, action: string): Promise<any> {
  try {
    return await response.json();
  } catch (error) {
    throw new Error(`${action}返回了无法解析的数据`, { cause: error });
  }
}

async function request(path: string, options: RequestInit, action: string): Promise<any> {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch (error) {
    if (options.signal?.aborted) throw new Error(`${action}已取消`, { cause: error });
    throw new Error(`${action}无法连接 WorkBuddy 中国站`, { cause: error });
  }
  const body = await responseBody(response, action);
  if (!response.ok || body?.code !== 0) throw new Error(`${action}失败（${body?.message ?? body?.msg ?? response.status}）`);
  return body.data;
}

function enterpriseHeaders(session: any): Record<string, string> {
  const enterpriseId = session.account?.enterpriseId;
  return {
    ...(enterpriseId ? { "X-Enterprise-Id": enterpriseId, "X-Tenant-Id": enterpriseId } : {}),
    ...(session.auth?.domain ? { "X-Domain": session.auth.domain } : {}),
  };
}

async function poll(path: string, headers: Record<string, string>, action: string, timeoutMs: number, signal?: AbortSignal): Promise<any> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    await delay(1000, undefined, { signal });
    let response;
    try {
      response = await fetch(`${BASE_URL}${path}`, { headers: { ...REQUEST_HEADERS, ...headers }, signal });
    } catch (error) {
      if (signal?.aborted) throw new Error(`${action}已取消`, { cause: error });
      continue;
    }
    const body = await responseBody(response, action);
    if (response.ok && body?.code === 0 && body.data) return body.data;
    if (response.status === 401 || response.status === 403) throw new Error(`${action}失败（${body?.message ?? body?.msg ?? response.status}）`);
  }
  throw new Error(`${action}超时`);
}

function openBrowser(url: string): Promise<void> {
  const [command, args] = (process.platform === "win32"
    ? ["rundll32.exe", ["url.dll,FileProtocolHandler", url]]
    : process.platform === "darwin"
      ? ["open", [url]]
      : ["xdg-open", [url]]) as [string, string[]];
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { detached: true, stdio: "ignore", windowsHide: true });
    child.once("spawn", () => {
      child.unref();
      resolve();
    });
    child.once("error", reject);
  });
}

function textValue(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return undefined;
}

function tokenClaims(token: unknown): Record<string, any> {
  if (typeof token !== "string") return {};
  try {
    const payload = token.split(".")[1];
    if (!payload) return {};
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function normalizeApiKeyEntry(entry: any, now = Date.now()): ApiKeyEntry {
  const ref = textValue(entry?.ref);
  if (!ref || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(ref)) throw new Error("WorkBuddy API Key 引用无效");
  const id = textValue(entry?.id) ?? `dsh:${ref}`;
  return {
    id,
    ref,
    label: textValue(entry?.label) ?? "DSH 保存的 API Key",
    createdAt: Number.isFinite(entry?.createdAt) ? entry.createdAt : now,
    updatedAt: Number.isFinite(entry?.updatedAt) ? entry.updatedAt : now,
  };
}

export function createWorkBuddyApiKeyStore(entries: any[] = [], activeId?: string | null): WorkBuddyApiKeyStore {
  const keys: ApiKeyEntry[] = [];
  for (const entry of entries) {
    const normalized = normalizeApiKeyEntry(entry);
    if (!keys.some((item) => item.id === normalized.id || item.ref === normalized.ref)) keys.push(normalized);
  }
  const selected = activeId === null
    ? null
    : typeof activeId === "string" && keys.some((entry) => entry.id === activeId) ? activeId : keys[0]?.id;
  return { version: 1, activeId: selected, entries: keys };
}

export function upsertWorkBuddyApiKey(store: any, entry: any, now = Date.now()): WorkBuddyApiKeyStore {
  const current = createWorkBuddyApiKeyStore(store?.entries ?? [], store?.activeId);
  const incoming = normalizeApiKeyEntry({ ...entry, updatedAt: now }, now);
  const index = current.entries.findIndex((item) => item.id === incoming.id || item.ref === incoming.ref);
  if (index >= 0) incoming.createdAt = current.entries[index].createdAt;
  const entries = index >= 0
    ? current.entries.map((item, position) => position === index ? incoming : item)
    : [...current.entries, incoming];
  return { version: 1, activeId: incoming.id, entries };
}

export function serializeWorkBuddyApiKeys(store: any): string {
  const normalized = createWorkBuddyApiKeyStore(store?.entries ?? [], store?.activeId);
  return JSON.stringify(normalized);
}

export function parseWorkBuddyApiKeys(value: string): WorkBuddyApiKeyStore {
  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch (error) {
    throw new Error("WorkBuddy API Key 列表已损坏，请重新配置", { cause: error });
  }
  if (!Array.isArray(parsed?.entries)) throw new Error("WorkBuddy API Key 列表格式无效，请重新配置");
  return createWorkBuddyApiKeyStore(parsed.entries, parsed.activeId);
}

export function workBuddyApiKeyEntries(store: any): ApiKeyEntry[] {
  return (store?.entries ?? []).map(({ id, ref, label, createdAt, updatedAt }: ApiKeyEntry) => ({ id, ref, label, createdAt, updatedAt }));
}

function normalizeAccount(account: any, auth: any): WorkBuddyAccount {
  // The account endpoint has returned both a flat object and wrapped objects
  // across WorkBuddy versions. Keep all known wrappers in the lookup so a newly
  // added account gets the same display metadata as an imported account.
  const sources = [
    account,
    account?.account,
    account?.user,
    account?.userInfo,
    account?.profile,
    account?.data,
  ].filter((source) => source && typeof source === "object");
  const read = (...keys: string[]) => textValue(...sources.flatMap((source: any) => keys.map((key) => source[key])));
  const claims = tokenClaims(auth?.accessToken);
  const userId = read("userId", "uid", "user_id", "id") ?? textValue(claims.userId, claims.uid, claims.user_id, claims.sub);
  const enterpriseId = read("enterpriseId", "tenantId", "enterprise_id", "tenant_id")
    ?? textValue(claims.enterpriseId, claims.tenantId, claims.enterprise_id, claims.tenant_id);
  const email = read("email", "mail", "emailAddress") ?? textValue(claims.email, claims.mail);
  const uin = read("uin", "phoneNumber", "phone", "mobile", "mobilePhone")
    ?? textValue(claims.uin, claims.phoneNumber, claims.phone_number, claims.mobile);
  const type = read("type", "accountType", "account_type");
  const displayName = read("displayName", "name", "nickname", "username", "accountName")
    ?? uin
    ?? textValue(claims.displayName, claims.name, claims.nickname, claims.username, claims.preferred_username)
    ?? email;
  return {
    ...(userId ? { userId } : {}),
    ...(enterpriseId ? { enterpriseId } : {}),
    ...(email ? { email } : {}),
    ...(uin ? { uin } : {}),
    ...(type ? { type } : {}),
    ...(displayName ? { displayName } : {}),
  };
}

export function workBuddySessionId(session: any): string {
  const account = normalizeAccount(session?.account, session?.auth);
  if (account.userId) return `user:${account.userId}`;
  if (account.email) return `email:${account.email}`;
  if (account.enterpriseId) return `enterprise:${account.enterpriseId}`;
  const refreshToken = session?.auth?.refreshToken ?? session?.auth?.accessToken;
  if (!refreshToken) throw new Error("WorkBuddy 登录会话缺少账号标识和令牌");
  return `token:${createHash("sha256").update(refreshToken).digest("hex")}`;
}

export function workBuddySessionLabel(session: any): string {
  const account = normalizeAccount(session?.account, session?.auth);
  return account.displayName ?? account.email ?? account.userId ?? account.enterpriseId ?? `账号 ${workBuddySessionId(session).slice(-8)}`;
}

export function normalizeWorkBuddySessionEntry(session: any, now = Date.now()): WorkBuddySession {
  const normalized = {
    auth: calculateExpiresAt(session?.auth),
    account: normalizeAccount(session?.account, session?.auth),
  };
  if (!normalized.auth.accessToken || !normalized.auth.refreshToken) throw new Error("WorkBuddy 登录会话无效");
  const id = typeof session?.id === "string" && session.id.trim() ? session.id : workBuddySessionId(normalized);
  const createdAt = Number.isFinite(session?.createdAt) ? session.createdAt : now;
  return {
    id,
    label: typeof session?.label === "string" && session.label.trim() ? session.label : workBuddySessionLabel(normalized),
    createdAt,
    updatedAt: Number.isFinite(session?.updatedAt) ? session.updatedAt : now,
    ...normalized,
  };
}

export function createWorkBuddySessionStore(entries: any[] = [], activeId?: string): WorkBuddySessionStore {
  const sessions: WorkBuddySession[] = [];
  for (const entry of entries as any[]) {
    const normalized = normalizeWorkBuddySessionEntry(entry);
    if (!sessions.some((item) => item.id === normalized.id)) sessions.push(normalized);
  }
  const selected = typeof activeId === "string" && sessions.some((entry) => entry.id === activeId) ? activeId : sessions[0]?.id;
  return { version: 1, activeId: selected, sessions };
}

export function upsertWorkBuddySession(store: any, session: any, now = Date.now()): WorkBuddySessionStore {
  const current = createWorkBuddySessionStore(store?.sessions ?? [], store?.activeId);
  const incoming = normalizeWorkBuddySessionEntry({ ...session, updatedAt: now }, now);
  const index = current.sessions.findIndex((entry) => entry.id === incoming.id);
  if (index >= 0) incoming.createdAt = current.sessions[index].createdAt;
  const sessions = index >= 0
    ? current.sessions.map((entry, position) => position === index ? incoming : entry)
    : [...current.sessions, incoming];
  return { version: 1, activeId: incoming.id, sessions };
}

export function activeWorkBuddySession(store: any): WorkBuddySession | undefined {
  return store?.sessions?.find((entry: WorkBuddySession) => entry.id === store.activeId) ?? store?.sessions?.[0];
}

export function workBuddySessionAccounts(store: any) {
  return (store?.sessions ?? []).map(({ id, label, account, createdAt, updatedAt }: WorkBuddySession) => ({
    id,
    label,
    accountName: label,
    userId: account?.userId ?? null,
    account,
    createdAt,
    updatedAt,
  }));
}

export async function loginWorkBuddy(onAuthUrl?: (url: string, opened: boolean) => void, signal?: AbortSignal) {
  const state = await request("/auth/state?platform=CLI", {
    method: "POST",
    headers: { ...REQUEST_HEADERS, ...NO_ACCOUNT_HEADERS },
    body: "{}",
    signal,
  }, "创建 WorkBuddy 登录会话");
  if (!state?.state || !state?.authUrl) throw new Error("WorkBuddy 登录接口没有返回登录地址");
  try {
    await openBrowser(state.authUrl);
    onAuthUrl?.(state.authUrl, true);
  } catch {
    onAuthUrl?.(state.authUrl, false);
  }
  const auth = calculateExpiresAt(await poll(
    `/auth/token?state=${encodeURIComponent(state.state)}`,
    NO_ACCOUNT_HEADERS,
    "等待 WorkBuddy 登录",
    10 * 60_000,
    signal,
  ));
  if (!auth.accessToken || !auth.refreshToken) throw new Error("WorkBuddy 登录接口没有返回完整令牌");
  const account = await poll(
    `/login/account?state=${encodeURIComponent(state.state)}`,
    { ...enterpriseHeaders({ auth }), authorization: `Bearer ${auth.accessToken}`, ...NO_ID_HEADERS },
    "获取 WorkBuddy 账号",
    60_000,
    signal,
  );
  return { auth, account: normalizeAccount(account, auth) };
}

export async function refreshWorkBuddySession(session: any, signal?: AbortSignal) {
  if (!session?.auth?.refreshToken) throw new Error("WorkBuddy 登录会话缺少刷新令牌，请重新登录");
  const auth = await request("/auth/token/refresh", {
    method: "POST",
    headers: {
      ...REQUEST_HEADERS,
      ...enterpriseHeaders(session),
      "X-Refresh-Token": session.auth.refreshToken,
      "X-Auth-Refresh-Source": "plugin",
    },
    body: "{}",
    signal,
  }, "刷新 WorkBuddy 登录令牌");
  const fresh = calculateExpiresAt(auth);
  const merged = { ...session.auth, ...fresh, refreshToken: fresh?.refreshToken ?? session.auth.refreshToken };
  if (!merged.accessToken) throw new Error("WorkBuddy 刷新接口没有返回访问令牌");
  return { auth: merged, account: normalizeAccount(session.account, merged) };
}

export function serializeWorkBuddySession(session: any): string {
  if (!session?.auth?.accessToken || !session?.auth?.refreshToken) throw new Error("WorkBuddy 登录会话无效");
  return JSON.stringify({ auth: calculateExpiresAt(session.auth), account: normalizeAccount(session.account, session.auth) });
}

export function serializeWorkBuddySessions(store: any): string {
  const normalized = createWorkBuddySessionStore(store?.sessions ?? [], store?.activeId);
  if (normalized.sessions.length === 0) throw new Error("WorkBuddy 登录账号列表为空");
  return JSON.stringify(normalized);
}

export function parseWorkBuddySession(value: string) {
  let session: any;
  try {
    session = JSON.parse(value);
  } catch (error) {
    throw new Error("WorkBuddy 登录凭据已损坏，请重新登录", { cause: error });
  }
  if (!session?.auth?.accessToken || !session?.auth?.refreshToken) throw new Error("WorkBuddy 登录凭据不完整，请重新登录");
  return { auth: calculateExpiresAt(session.auth), account: normalizeAccount(session.account, session.auth) };
}

export function parseWorkBuddySessions(value: string) {
  let parsed: any;
  try {
    parsed = JSON.parse(value);
  } catch (error) {
    throw new Error("WorkBuddy 登录账号列表已损坏，请重新登录", { cause: error });
  }
  if (Array.isArray(parsed?.sessions)) return createWorkBuddySessionStore(parsed.sessions, parsed.activeId);
  if (parsed?.auth) {
    const session = parseWorkBuddySession(value);
    return createWorkBuddySessionStore([session], workBuddySessionId(session));
  }
  throw new Error("WorkBuddy 登录账号列表格式无效，请重新登录");
}

export function sessionNeedsRefresh(session: any, now = Date.now()): boolean {
  const expiresAt = Number(session?.auth?.expiresAt);
  if (Number.isFinite(expiresAt)) return expiresAt <= now + 2 * 60_000;
  try {
    const payload = JSON.parse(Buffer.from(session.auth.accessToken.split(".")[1], "base64url").toString("utf8"));
    return Number.isFinite(payload.exp) ? payload.exp * 1000 <= now + 2 * 60_000 : true;
  } catch {
    return true;
  }
}

export function sessionCacheDeadline(session: any, now = Date.now()): number {
  const expiresAt = Number(session?.auth?.expiresAt);
  return Number.isFinite(expiresAt)
    ? Math.max(now, Math.min(expiresAt - 2 * 60_000, now + 30 * 60_000))
    : now + 5 * 60_000;
}
