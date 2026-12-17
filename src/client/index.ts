import type { Context } from "@deepseek-ai/cordis";
import type {} from "@deepseek-ai/dsh-client-locale/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-settings-models/client";
import type {} from "@deepseek-ai/dsh-client-ui-plugin-manager/client";
import type {} from "@deepseek-ai/dsh-client-ui-conversation/client";
import type {} from "@deepseek-ai/dsh-client-ui-session/client";
import { NS, en, zh } from "./locales.ts";
import { WorkBuddyProviderCard } from "./components/WorkBuddyProviderCard.tsx";
import { WorkBuddyPluginDetails } from "./components/WorkBuddyPluginDetails.tsx";
import { WorkBuddyCreditsDock } from "./components/WorkBuddyCreditsDock.tsx";
import { WorkBuddyNewSessionCredential } from "./components/WorkBuddyNewSessionCredential.tsx";

export const inject = ["slots", "locale"];

export function apply(ctx: Context): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "llm-workbuddy: dictionaries");
  const t = ctx.locale.bind(NS);

  // The provider-card keyed slot dispatches by the serving adapter namespace.
  // WorkBuddy is served by the pi-ai adapter and also exposes its own plugin
  // settings namespace, so register for both dispatch keys and let the
  // component filter rows by provider id.
  ctx.slots.inject("settings.models.provider-card", () => ctx.slots.register({
    name: "settings.models.provider-card",
    key: "llm-pi-ai",
    locale: NS,
  }, WorkBuddyProviderCard));
  ctx.slots.inject("settings.models.provider-card", () => ctx.slots.register({
    name: "settings.models.provider-card",
    key: "llm-workbuddy",
    locale: NS,
  }, WorkBuddyProviderCard));

  ctx.slots.inject("plugins.detail.section", () => ctx.slots.register({
    name: "plugins.detail.section",
    id: "llm-workbuddy",
    order: 100,
    label: () => t("auth.heading"),
    locale: NS,
  }, WorkBuddyPluginDetails));

  ctx.slots.inject("conversation.composer.dock", () => ctx.slots.register({
    name: "conversation.composer.dock",
    id: "workbuddy-credits",
    order: 100,
    label: () => t("dock.slotLabel"),
    locale: NS,
  }, WorkBuddyCreditsDock));

  ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
    name: "conversation.input.dock",
    id: "workbuddy-new-session-credential",
    order: 50,
    label: () => t("dock.pendingSlotLabel"),
    locale: NS,
  }, WorkBuddyNewSessionCredential));
}
