import type { WorkBuddyTranslate } from "../labels.ts";
import type { PortalLike } from "./CreditExpiryRing.tsx";
import { useAuthController } from "../hooks/useAuthController.ts";
import { AuthSection } from "./AuthSection.tsx";
import { AccountOverview } from "./AccountOverview.tsx";
import { UsagePanel } from "./UsagePanel.tsx";
import { ModelEditor } from "./ModelEditor.tsx";
import base from "../wb-base.module.css";
import css from "../wb-settings.module.css";

export function WorkBuddySettings({
  t,
  Portal,
}: {
  t: WorkBuddyTranslate;
  Portal: PortalLike;
}) {
  const controller = useAuthController(t);
  return (
    <div className={`${base.root} ${css.root}`}>
      <AuthSection t={t} controller={controller} />
      <AccountOverview t={t} controller={controller} />
      <UsagePanel t={t} Portal={Portal} />
      <ModelEditor t={t} />
    </div>
  );
}
