import type { WorkBuddyTranslate } from "../labels.ts";
import { useAuthController } from "../hooks/useAuthController.ts";
import { AuthSection } from "./AuthSection.tsx";
import { AccountOverview } from "./AccountOverview.tsx";
import { UsagePanel } from "./UsagePanel.tsx";
import { ModelEditor } from "./ModelEditor.tsx";
import base from "../base.module.css";
import css from "../settings.module.css";

export function Settings({ t }: { t: WorkBuddyTranslate }) {
  const controller = useAuthController(t);
  return (
    <div className={`${base.root} ${css.root}`}>
      <AuthSection t={t} controller={controller} />
      <AccountOverview t={t} controller={controller} />
      <UsagePanel t={t} />
      <ModelEditor t={t} />
    </div>
  );
}
