import type { PropsLocale, PropsRuntime } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "@deepseek-ai/dsh-client-ui-settings-models/client";
import type {} from "../locales.ts";
import { Settings } from "./Settings.tsx";
import { LEGACY_WORKBUDDY_PROVIDER, WORKBUDDY_PROVIDER } from "../../shared/provider.ts";
import css from "../settings.module.css";

export type ProviderCardProps = PropsRuntime<"settings.models.provider-card"> & PropsLocale<"llmWorkbuddy">;

export function ProviderCard({ provider, t }: ProviderCardProps) {
  if (provider.provider !== WORKBUDDY_PROVIDER && provider.provider !== LEGACY_WORKBUDDY_PROVIDER) return null;
  return (
    <div className={css.providerGate}>
      <Settings t={t} />
    </div>
  );
}
