import type { PropsLocale, PropsRuntime } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "@deepseek-ai/dsh-client-ui-plugin-manager/client";
import type {} from "../locales.ts";
import { Settings } from "./Settings.tsx";

export const PACKAGE_NAME = "@ikeq/dsh-llm-workbuddy";

export type PluginDetailsProps = PropsRuntime<"plugins.detail.section"> & PropsLocale<"llmWorkbuddy">;

export function PluginDetails({ subject, t }: PluginDetailsProps) {
  const pkg = subject.kind === "bundle" || subject.kind === "row" ? subject.pkg : undefined;
  if (!pkg || pkg.name !== PACKAGE_NAME) return null;
  return <Settings t={t} />;
}
