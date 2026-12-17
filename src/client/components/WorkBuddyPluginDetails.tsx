import type { PropsLocale, PropsRuntime } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "@deepseek-ai/dsh-client-ui-plugin-manager/client";
import type {} from "../locales.ts";
import { WorkBuddySettings } from "./WorkBuddySettings.tsx";

export const PACKAGE_NAME = "@axiaohungry/dsh-llm-workbuddy";

export type PluginDetailsProps = PropsRuntime<"plugins.detail.section"> & PropsLocale<"llmWorkbuddy">;

export function WorkBuddyPluginDetails({ subject, useDocumentPortal, t }: PluginDetailsProps) {
  const Portal = useDocumentPortal();
  const pkg = subject.kind === "bundle" || subject.kind === "row" ? subject.pkg : undefined;
  if (!pkg || pkg.name !== PACKAGE_NAME) return null;
  return <WorkBuddySettings t={t} Portal={Portal} />;
}
