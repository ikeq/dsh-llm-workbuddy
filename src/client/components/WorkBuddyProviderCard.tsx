import type { PropsLocale, PropsRuntime } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "@deepseek-ai/dsh-client-ui-settings-models/client";
import type {} from "../locales.ts";
import { WorkBuddySettings } from "./WorkBuddySettings.tsx";

export type ProviderCardProps = PropsRuntime<"settings.models.provider-card"> & PropsLocale<"llmWorkbuddy">;

export function WorkBuddyProviderCard({ provider, useDocumentPortal, t }: ProviderCardProps) {
  const Portal = useDocumentPortal();
  if (provider.provider !== "workbuddy-cn" && provider.provider !== "codebuddy-cn") return null;
  return <WorkBuddySettings t={t} Portal={Portal} />;
}
