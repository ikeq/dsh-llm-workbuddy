import { useEffect, useId, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { Tooltip, useDismissOnOutsidePointer } from "@deepseek-ai/dsh-client-ui-primitives/client";
import type { CreditSegment } from "../../shared/api.ts";
import { creditDistribution, expiryDate, expiryText, formatCredits } from "../format.ts";
import { creditGroupLabel, expiryDateLabels, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import css from "../credits.module.css";

/** The DSH document portal is display:contents, so children stay body-level without a layout box. */
export type PortalLike = ComponentType<{ children?: ReactNode; onKeyDown?: (event: KeyboardEvent) => void }>;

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
  creditError,
}: {
  t: WorkBuddyTranslate;
  Portal: PortalLike;
  label: string;
  segments: CreditSegment[] | null | undefined;
  credits: number | null | undefined;
  accountName: string;
  creditError: string | null | undefined;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const anchorName = `--dsh-credit-${useId().replace(/[^\w-]/g, "")}`;
  const groups = creditDistribution(segments).filter((group) => group.value > 0);
  const items = Array.isArray(segments)
    ? [...segments].sort((left, right) => (left.expiresAt ?? Infinity) - (right.expiresAt ?? Infinity))
    : [];
  const now = Date.now();
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const summary = `${t("credits.detailsHeading")} · ${creditError || expiryText(segments, now, textLabels)}`;

  useDismissOnOutsidePointer(rootRef, open, setOpen, panelRef);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent): void => {
      if (event.target instanceof Node
        && rootRef.current?.contains(event.target) !== true
        && panelRef.current?.contains(event.target) !== true) {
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
      <Tooltip label={summary} side="top" delayMs={200} disabled={open} portal>
        <button
          type="button"
          className={css.trigger}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => { setOpen(!open); }}
        >
          {label}
        </button>
      </Tooltip>
      {open && (
        <Portal>
          <div
            ref={panelRef}
            className={css.panel}
            style={{ positionAnchor: anchorName }}
            role="dialog"
            aria-label={t("credits.detailsHeading")}
          >
            <div className={css.panelHeader}>
              <strong className={css.panelTitle}>{t("credits.detailsHeading")}</strong>
              <span className={css.dialogOwner}>{accountName || t("credits.detailsOwnerDefault")}</span>
            </div>
            <div className={css.titleRule} aria-hidden="true" />
            <div className={css.summaryBlock}>
              <div className={css.summaryTotal}>
                <span className={css.summaryLabel}>{t("credits.detailsRemaining")}</span>
                <strong className={css.summaryAmount}>
                  {typeof credits === "number" ? formatCredits(credits) : "—"}
                </strong>
              </div>
              {groups.length > 0
                ? (
                  <dl className={css.summaryGroups}>
                    {groups.map((group) => (
                      <div key={group.key} className={css.summaryRow}>
                        <dt>{creditGroupLabel(t, group.key)}</dt>
                        <dd>{formatCredits(group.value)}</dd>
                      </div>
                    ))}
                  </dl>
                )
                : <div className={css.summaryEmpty}>{t("credits.detailsNoBatches")}</div>}
            </div>
            <div className={css.upcoming}>{creditError || expiryText(segments, now, textLabels)}</div>
            <div className={css.batches} tabIndex={0} aria-label={t("credits.detailsBatchesAria")}>
              {items.length === 0
                ? <span>{t("credits.detailsEmptyBatches")}</span>
                : items.map((item, index) => {
                  const validExpiry = typeof item.expiresAt === "number" && Number.isFinite(item.expiresAt);
                  return (
                    <div key={`${item.source ?? "credit"}-${item.expiresAt ?? "unknown"}-${index}`} className={css.batchItem}>
                      <div className={css.batchTitle}>
                        {String(item.source || t("credits.batchSourceDefault"))} · {t("credits.points", { amount: formatCredits(item.remaining) })}
                      </div>
                      <small className={css.batchDetail}>
                        {`${expiryDate(item.expiresAt, dateLabels)}${validExpiry ? ` · ${expiryText([item], now, textLabels)}` : ""}`}
                      </small>
                    </div>
                  );
                })}
            </div>
          </div>
        </Portal>
      )}
    </span>
  );
}
