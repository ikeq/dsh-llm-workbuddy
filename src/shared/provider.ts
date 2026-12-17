/** Canonical WorkBuddy provider id used by DSH settings and model routing. */
export const WORKBUDDY_PROVIDER = "workbuddy-cn";
export const LEGACY_WORKBUDDY_PROVIDER = "codebuddy-cn";
export const WORKBUDDY_PROVIDERS: ReadonlySet<string> = new Set([
  WORKBUDDY_PROVIDER,
  LEGACY_WORKBUDDY_PROVIDER,
]);
export const WORKBUDDY_DISPLAY_NAME = "WorkBuddy 中国区";
export const WORKBUDDY_PROVIDER_PATTERN = /(?:^|-)(?:work-?buddy|code-?buddy)(?:-|$)/;

export function normalizeProviderName(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isWorkBuddyProvider(value: unknown): boolean {
  const normalized = normalizeProviderName(value);
  return normalized.length > 0 && WORKBUDDY_PROVIDER_PATTERN.test(normalized);
}

export function directWorkBuddyProvider(value: unknown): string | undefined {
  const normalized = normalizeProviderName(value);
  return normalized === WORKBUDDY_PROVIDER || normalized === LEGACY_WORKBUDDY_PROVIDER ? normalized : undefined;
}

export function isModLensWorkBuddyProvider(value: unknown): boolean {
  const normalized = normalizeProviderName(value);
  return /^modlens-(?:work-?buddy|code-?buddy)(?:-|$)/.test(normalized);
}
