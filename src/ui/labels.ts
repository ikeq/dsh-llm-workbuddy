import type { TranslateNS } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "./locales.ts";
import type { CreditGroupKey, ExpiryTextLabels } from "./format.ts";
import type { AccountTextLabels, ApiKeyTextLabels, ExpiryDateLabels } from "./format.ts";

export type WorkBuddyTranslate = TranslateNS<"llmWorkbuddy">;

export function accountLabels(t: WorkBuddyTranslate): AccountTextLabels {
  return { unnamed: t("account.unnamed") };
}

export function apiKeyLabels(t: WorkBuddyTranslate): ApiKeyTextLabels {
  return {
    environment: (ref) => t("account.environment", { ref }),
    saved: t("account.savedKey"),
    unavailable: (label) => t("account.unavailable", { label }),
  };
}

export function expiryLabels(t: WorkBuddyTranslate): ExpiryTextLabels {
  return {
    unknown: t("credits.expiryUnknown"),
    expired: t("credits.expiryExpired"),
    underHour: t("credits.expiryUnderHour"),
    hours: (hours) => t("credits.expiryHours", { hours }),
    days: (days) => t("credits.expiryDays", { days }),
    combine: (amount, remaining, expired) => t(
      expired ? "credits.expiryExpiredLine" : "credits.expiryWillExpire",
      { amount, remaining },
    ),
  };
}

export function expiryDateLabels(t: WorkBuddyTranslate): ExpiryDateLabels {
  return {
    unknown: t("credits.expiryUnknown"),
    suffix: t("credits.dateSuffix"),
  };
}

export function creditGroupLabel(t: WorkBuddyTranslate, key: CreditGroupKey): string {
  switch (key) {
    case "within3": {
      return t("credits.group.within3");
    }
    case "within7": {
      return t("credits.group.within7");
    }
    case "after7": {
      return t("credits.group.after7");
    }
    default: {
      return t("credits.group.unknown");
    }
  }
}
