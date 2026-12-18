import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { useDismissOnOutsidePointer } from "@deepseek-ai/dsh-client-ui-primitives/client";
import type { CreditSegment } from "../../shared/api.ts";
import { authRequest } from "../api.ts";
import { creditDistribution, expiryText, formatCredits } from "../format.ts";
import { creditGroupLabel, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import type { AccountCheckinRecord, AccountOverviewData } from "../../shared/api.ts";
import css from "../credits.module.css";

/** The DSH document portal is display:contents, so children stay body-level without a layout box. */
export type PortalLike = ComponentType<{
  children?: ReactNode;
  onKeyDown?: (event: KeyboardEvent) => void;
}>;

/**
 * The remaining-credits reading opens the credit breakdown. The panel follows
 * the official DSH context meter pattern: CSS-anchored
 * document portal, a role="dialog" surface, outside-pointer and Escape dismissal.
 */
export function CreditDetailsPopover({
  t,
  Portal,
  label,
  segments,
  credits,
  accountName,
  accountId,
  creditError,
}: {
  t: WorkBuddyTranslate;
  Portal: PortalLike;
  label: string;
  segments: CreditSegment[] | null | undefined;
  credits: number | null | undefined;
  accountName: string;
  accountId?: string | null;
  creditError: string | null | undefined;
}) {
  const [open, setOpen] = useState(false);
  const [checkin, setCheckin] = useState<AccountCheckinRecord | null>(null);
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const anchorName = `--dsh-credit-${useId().replace(/[^\w-]/g, "")}`;
  const groups = creditDistribution(segments).filter((group) => group.value > 0);
  const now = Date.now();
  const textLabels = expiryLabels(t);

  useDismissOnOutsidePointer(rootRef, open, setOpen, panelRef);

  useEffect(() => {
    if (!open || !accountId) return;
    let disposed = false;
    void authRequest<AccountOverviewData>("accounts", {})
      .then((result) => {
        if (disposed) return;
        const record = result.accounts?.find((item) => item.id === accountId);
        setCheckin(record?.checkin ?? null);
      })
      .catch(() => {
        if (!disposed) setCheckin(null);
      });
    return () => {
      disposed = true;
    };
  }, [open, accountId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent): void => {
      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target) !== true &&
        panelRef.current?.contains(event.target) !== true
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick, true);
    };
  }, [open]);

  return (
    <span ref={rootRef} style={{ anchorName }} className={css.root}>
      <button
        type="button"
        className={css.trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
        }}>
        {label}
      </button>
      {open && (
        <Portal>
          <div
            ref={panelRef}
            className={css.panel}
            style={{ positionAnchor: anchorName }}
            role="dialog"
            aria-label={t("credits.detailsHeading")}>
            <div className={css.panelTitle}>
              <span className={css.panelTitleLabel} aria-live="polite">
                {checkin?.message
                  ? checkin.ok && checkin.reward != null
                    ? t("overview.checkinReward", {
                        message: checkin.message,
                        reward: formatCredits(checkin.reward),
                      })
                    : checkin.message
                  : t("overview.pendingCheckin")}
              </span>
            </div>
            <div className={css.titleRule} aria-hidden="true" />
            <dl className={css.panelDetails}>
              <dt>{t("credits.detailsHeading")}</dt>
              <dd>{accountName || t("credits.detailsOwnerDefault")}</dd>
              <dt>{t("credits.detailsRemaining")}</dt>
              <dd>{typeof credits === "number" ? formatCredits(credits) : "—"}</dd>
              {groups.length > 0 ? (
                groups.map((group) => (
                  <Fragment key={group.key}>
                    <dt>{creditGroupLabel(t, group.key)}</dt>
                    <dd>{formatCredits(group.value)}</dd>
                  </Fragment>
                ))
              ) : (
                <dt>{t("credits.detailsNoBatches")}</dt>
              )}
            </dl>
            <div className={css.upcoming}>
              {creditError || expiryText(segments, now, textLabels)}
            </div>
          </div>
        </Portal>
      )}
    </span>
  );
}
