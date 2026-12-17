export interface AuthStatus {
  ok?: boolean;
  mode: "api-key" | "token";
  globalMode?: "api-key" | "token";
  routingEnabled: boolean;
  sessionId?: string | null;
  sessionBinding?: SessionBinding | null;
  sessionBindingValid?: boolean;
  lastUsedBinding?: SessionBinding | null;
  lastUsedBindingValid?: boolean;
  effectiveBinding?: SessionBinding | null;
  suggestedBinding?: SessionBinding | null;
  suggestedAccountId?: string | null;
  suggestedApiKeyId?: string | null;
  authenticated?: boolean;
  activeAccountId?: string | null;
  globalActiveAccountId?: string | null;
  accounts?: AccountEntry[];
  apiKeys?: ApiKeyEntry[];
  activeApiKeyId?: string | null;
  globalActiveApiKeyId?: string | null;
  apiKeyConfigured?: boolean;
  credits?: number | null;
  totalDosage?: number | null;
  segments?: CreditSegment[];
  unlimited?: boolean;
  cycleResetTime?: string | number | null;
  creditError?: string | null;
  creditLoading?: boolean;
  todayUsage?: TodayUsage | null;
  todayUsageError?: string | null;
}

export interface SessionBinding {
  mode: "api-key" | "token";
  accountId?: string;
  apiKeyRef?: string;
}

export interface AccountEntry {
  id: string;
  accountName?: string;
  label?: string;
  userId?: string | null;
  account?: {
    displayName?: string;
    email?: string;
    userId?: string;
  };
}

export interface ApiKeyEntry {
  id: string;
  kind?: "environment" | "dsh" | string;
  label?: string;
  ref?: string;
  configured?: boolean;
  masked?: string;
  source?: string;
}

export interface CreditSegment {
  source?: string;
  remaining: number;
  expiresAt?: number | null;
}

export interface TodayUsage {
  synced?: boolean;
  count?: number;
  used?: number;
}

export interface AccountCheckinRecord {
  date?: string;
  ok?: boolean;
  already?: boolean;
  unsupported?: boolean;
  reward?: number | null;
  checkedAt?: number | null;
  message?: string;
  code?: number | null;
}

export interface AccountOverviewRecord {
  id: string;
  checkin?: AccountCheckinRecord | null;
  credits?: number | null;
  segments?: CreditSegment[];
  unlimited?: boolean;
  balanceAt?: number | null;
  creditError?: string | null;
}

export interface AccountOverviewData {
  ok?: boolean;
  date: string;
  accounts?: AccountOverviewRecord[];
  running?: boolean;
}

export interface ModelOverride {
  id: string;
  name?: string;
  contextWindow?: number;
  maxTokens?: number;
  input?: string[];
  reasoningEfforts?: unknown;
}

export interface ModelsResponse {
  ok: boolean;
  models: ModelOverride[] | null;
  revision?: number;
  message?: string;
}

export interface DiscoverModelsResponse {
  ok: boolean;
  models: Array<{ id: string; name?: string; contextWindow?: number; maxTokens?: number }>;
  message?: string;
}

export interface UsageTotals {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  totalTokens: number;
  calls: number;
  missingUsage: number;
  speedOutputTokens: number;
  speedMs: number;
  speedSamples: number;
  speed: number | null;
}

export interface UsageTrendPoint extends UsageTotals {
  bucket: string;
}

export interface UsageProviderRow extends UsageTotals {
  provider: string;
}

export interface UsageModelRow extends UsageTotals {
  provider: string;
  model: string;
}

export interface UsageScanStatus {
  scanning?: boolean;
  done?: number;
  totalFiles?: number;
  lastScanAt?: number | null;
  supportsZstd?: boolean;
  failedFiles?: number;
  incompleteFiles?: number;
  badLines?: number;
  readError?: boolean;
  cacheError?: boolean;
}

export interface UsageResponse {
  ok: boolean;
  timezone?: string;
  period?: string;
  granularity?: string;
  summary: Record<"today" | "week" | "month" | "all", UsageTotals>;
  trend: UsageTrendPoint[];
  models: UsageModelRow[];
  providers: UsageProviderRow[];
  filters: {
    providers: string[];
    models: string[];
  };
  scan: UsageScanStatus;
  message?: string;
}
