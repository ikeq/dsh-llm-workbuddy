import { useState } from "react";
import { Button, Modal, Tooltip } from "@deepseek-ai/dsh-client-ui-primitives/client";
import type { CreditSegment } from "../../shared/api.ts";
import { creditDistribution, creditRingBackground, expiryDate, expiryText, formatCredits } from "../format.ts";
import { creditGroupLabel, expiryDateLabels, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import css from "../credits.module.css";

/**
 * A 17px ring whose hover/focus summary comes from the official Tooltip.
 * Clicking (or activating the button with the keyboard) opens the detailed
 * breakdown in the official Modal, which owns focus transfer, Escape dismissal
 * and stacking above the conversation.
 */
export function CreditExpiryRing({
  t,
  segments,
  credits,
  accountName,
  creditError,
}: {
  t: WorkBuddyTranslate;
  segments: CreditSegment[] | null | undefined;
  credits: number | null | undefined;
  accountName: string;
  creditError: string | null | undefined;
}) {
  const [open, setOpen] = useState(false);
  const groups = creditDistribution(segments).filter((group) => group.value > 0);
  const background = creditRingBackground(segments);
  const items = Array.isArray(segments)
    ? [...segments].sort((left, right) => (left.expiresAt ?? Infinity) - (right.expiresAt ?? Infinity))
    : [];
  const now = Date.now();
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const summary = `${t("credits.ringHeading")} · ${creditError || expiryText(segments, now, textLabels)}`;

  return (
    <>
      <Tooltip label={summary} side="top" portal>
        <Button
          variant="ghost"
          size="sm"
          className={css.ringTrigger}
          aria-label={t("credits.ringAria")}
          aria-haspopup="dialog"
          onClick={() => { setOpen(true); }}
        >
          <span className={css.ringMini} aria-hidden="true" style={{ background }} />
        </Button>
      </Tooltip>
      <Modal
        open={open}
        onClose={() => { setOpen(false); }}
        title={t("credits.ringHeading")}
        closeLabel={t("confirm.cancel")}
        className={css.detailsDialog}
      >
        <span className={css.dialogOwner}>{accountName || t("credits.ringOwnerDefault")}</span>
        <div className={css.bubbleVisual}>
          <div className={css.bigRing} style={{ background }}>
            <div className={css.ringCenter}>
              <strong className={css.ringAmount}>{typeof credits === "number" ? formatCredits(credits) : "—"}</strong>
              <small className={css.ringCaption}>{t("credits.ringCaption")}</small>
            </div>
          </div>
          <div className={css.bubbleLegend}>
            {groups.length > 0
              ? groups.map((group) => (
                <div key={group.key} className={css.legendRow}>
                  <i className={css.dot} style={{ background: group.color }} aria-hidden="true" />
                  <span>{creditGroupLabel(t, group.key)} · {formatCredits(group.value)}</span>
                </div>
              ))
              : <span>{t("credits.ringNoBatches")}</span>}
          </div>
        </div>
        <div className={css.upcoming}>{creditError || expiryText(segments, now, textLabels)}</div>
        <div className={css.batches} tabIndex={0} aria-label={t("credits.ringBatchesAria")}>
          {items.length === 0
            ? <span>{t("credits.ringEmptyBatches")}</span>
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
      </Modal>
    </>
  );
}
