import type { AccountEntry, ApiKeyEntry, AuthStatus, CreditSegment } from "./types.ts";

export const WORKBUDDY_PROVIDER_PATTERN = /(?:^|-)(?:work-?buddy|code-?buddy)(?:-|$)/;

function normalizeProvider(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isWorkBuddyProvider(value: unknown): boolean {
  const normalized = normalizeProvider(value);
  return normalized.length > 0 && WORKBUDDY_PROVIDER_PATTERN.test(normalized);
}

export function isModLensWorkBuddyProvider(value: unknown): boolean {
  const normalized = normalizeProvider(value);
  return /^modlens-(?:work-?buddy|code-?buddy)(?:-|$)/.test(normalized);
}

export interface AccountTextLabels {
  unnamed: string;
}

const ZH_ACCOUNT_LABELS: AccountTextLabels = { unnamed: "未命名账号" };

export function accountLabel(account: Partial<AccountEntry> | null | undefined, labels: AccountTextLabels = ZH_ACCOUNT_LABELS): string {
  return account?.accountName
    || account?.label
    || account?.account?.displayName
    || account?.account?.email
    || account?.account?.userId
    || labels.unnamed;
}

export function accountText(account: Partial<AccountEntry> | null | undefined, labels: AccountTextLabels = ZH_ACCOUNT_LABELS): string {
  const label = accountLabel(account, labels);
  const userId = account?.userId || account?.account?.userId;
  return userId && userId !== label ? `${label} · ${String(userId).slice(0, 8)}` : label;
}

export interface ApiKeyTextLabels {
  environment: (ref: string) => string;
  saved: string;
  unavailable: (label: string) => string;
}

const ZH_API_KEY_LABELS: ApiKeyTextLabels = {
  environment: (ref) => `环境变量 ${ref}`,
  saved: "DSH 保存的 API Key",
  unavailable: (label) => `${label}（不可用）`,
};

export function apiKeyLabel(key: Partial<ApiKeyEntry> | null | undefined, labels: ApiKeyTextLabels = ZH_API_KEY_LABELS): string {
  return key?.label || (key?.kind === "environment" ? labels.environment(key.ref ?? "") : labels.saved);
}

export function apiKeyText(key: Partial<ApiKeyEntry> | null | undefined, labels: ApiKeyTextLabels = ZH_API_KEY_LABELS): string {
  const label = apiKeyLabel(key, labels);
  const suffix = key?.masked ? ` · ${key.masked}` : "";
  return key?.configured === false ? labels.unavailable(label) : `${label}${suffix}`;
}

export function formatCredits(value: unknown): string {
  const number = Number(value);
  return Number.isFinite(number) ? number.toLocaleString("zh-CN", { maximumFractionDigits: 2 }) : "—";
}

export interface ExpiryTextLabels {
  unknown: string;
  expired: string;
  underHour: string;
  hours: (hours: number) => string;
  days: (days: number) => string;
  combine: (amount: string, remaining: string, expired: boolean) => string;
}

export const zhExpiryLabels: ExpiryTextLabels = {
  unknown: "到期时间未知",
  expired: "已到期，待服务端更新",
  underHour: "不足 1 小时后到期",
  hours: (hours) => `${hours} 小时后到期`,
  days: (days) => `${days} 天后到期`,
  combine: (amount, remaining, expired) => `${amount} 积分${expired ? "：" : "将于 "}${remaining}`,
};

export function expiryText(segments: CreditSegment[] | null | undefined, now = Date.now(), labels: ExpiryTextLabels = zhExpiryLabels): string {
  const known = (Array.isArray(segments) ? segments : [])
    .filter((segment) => Number(segment.remaining) > 0 && typeof segment.expiresAt === "number" && Number.isFinite(segment.expiresAt))
    .sort((left, right) => (left.expiresAt as number) - (right.expiresAt as number));
  if (!known.length) return labels.unknown;
  const first = known[0];
  const firstExpiry = first.expiresAt as number;
  const amount = known
    .filter((segment) => segment.expiresAt === firstExpiry)
    .reduce((total, segment) => total + Number(segment.remaining), 0);
  const delta = firstExpiry - now;
  const remaining = delta <= 0
    ? labels.expired
    : delta < 3600_000
      ? labels.underHour
      : delta < 86400_000
        ? labels.hours(Math.ceil(delta / 3600_000))
        : labels.days(Math.ceil(delta / 86400_000));
  return labels.combine(formatCredits(amount), remaining, delta <= 0);
}

export interface ExpiryDateLabels {
  unknown: string;
  suffix: string;
}

export const zhExpiryDateLabels: ExpiryDateLabels = {
  unknown: "到期时间未知",
  suffix: "（北京时间）",
};

export function expiryDate(value: number | null | undefined, labels: ExpiryDateLabels = zhExpiryDateLabels): string {
  if (!(typeof value === "number" && Number.isFinite(value))) return labels.unknown;
  const documentLang = typeof document === "undefined" ? "" : document.documentElement?.lang ?? "";
  const locale = documentLang && !documentLang.toLowerCase().startsWith("zh") ? documentLang : "zh-CN";
  return new Date(value).toLocaleString(locale, { timeZone: "Asia/Shanghai", hour12: false }) + labels.suffix;
}

export type CreditGroupKey = "within3" | "within7" | "after7" | "unknown";

export interface CreditDistributionGroup {
  key: CreditGroupKey;
  label: string;
  value: number;
  color: string;
}

export function creditDistribution(segments: CreditSegment[] | null | undefined, now = Date.now()): CreditDistributionGroup[] {
  const groups: CreditDistributionGroup[] = [
    { key: "within3", label: "3 天内到期", value: 0, color: "#fb923c" },
    { key: "within7", label: "4–7 天到期", value: 0, color: "#facc15" },
    { key: "after7", label: "7 天后到期", value: 0, color: "#818cf8" },
    { key: "unknown", label: "到期未知", value: 0, color: "#94a3b8" },
  ];
  for (const item of Array.isArray(segments) ? segments : []) {
    const amount = Number(item.remaining);
    if (!Number.isFinite(amount) || amount <= 0) continue;
    const delta = typeof item.expiresAt === "number" && Number.isFinite(item.expiresAt) ? item.expiresAt - now : null;
    const index = delta === null ? 3 : delta <= 3 * 86400_000 ? 0 : delta <= 7 * 86400_000 ? 1 : 2;
    groups[index].value += amount;
  }
  return groups;
}

export function creditRingBackground(segments: CreditSegment[] | null | undefined): string {
  const groups = creditDistribution(segments).filter((group) => group.value > 0);
  const total = groups.reduce((sum, group) => sum + group.value, 0);
  if (!total) return "conic-gradient(#94a3b8 0% 100%)";
  let start = 0;
  return "conic-gradient(" + groups.map((group, index) => {
    const end = index === groups.length - 1 ? 100 : start + group.value / total * 100;
    const part = `${group.color} ${start}% ${end}%`;
    start = end;
    return part;
  }).join(", ") + ")";
}

export function compactTokens(value: unknown): string {
  const n = Number(value) || 0;
  if (n < 10_000) return formatCredits(n);
  const documentLang = typeof document === "undefined" ? "" : document.documentElement?.lang ?? "";
  const locale = documentLang && !documentLang.toLowerCase().startsWith("zh") ? documentLang : "zh-CN";
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 2 }).format(n);
}

export interface ModelSelectionShape {
  next?: { provider?: string } | null;
  lastUsed?: { provider?: string } | null;
  provider?: string;
}

export function selectedProvider(selection: ModelSelectionShape | null | undefined): string | undefined {
  return selection?.next?.provider ?? selection?.lastUsed?.provider ?? selection?.provider;
}

export interface CredentialOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export function pendingCredentialOptions(status: AuthStatus | null | undefined, mode: "api-key" | "token", labels?: {
  account?: AccountTextLabels;
  apiKey?: ApiKeyTextLabels;
}): CredentialOption[] {
  if (!status) return [];
  return mode === "token"
    ? (Array.isArray(status.accounts) ? status.accounts : []).map((account) => ({
      id: account.id,
      label: accountText(account, labels?.account),
    }))
    : (Array.isArray(status.apiKeys) ? status.apiKeys : []).map((key) => ({
      id: key.id,
      label: apiKeyText(key, labels?.apiKey),
      ...(key.configured === false ? { disabled: true } : {}),
    }));
}
