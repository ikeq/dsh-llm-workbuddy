import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import type { CreditSegment } from "../types.ts";
import { creditDistribution, creditRingBackground, expiryDate, expiryText, formatCredits } from "../format.ts";
import { creditGroupLabel, expiryDateLabels, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import css from "../wb-credits.module.css";

export type PortalLike = ComponentType<{ children?: ReactNode }>;

export function CreditExpiryRing({
  t,
  Portal,
  segments,
  credits,
  accountName,
  creditError,
}: {
  t: WorkBuddyTranslate;
  Portal: PortalLike;
  segments: CreditSegment[] | null | undefined;
  credits: number | null | undefined;
  accountName: string;
  creditError: string | null | undefined;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);

  const groups = creditDistribution(segments);
  const activeGroups = groups.filter((group) => group.value > 0);
  const background = creditRingBackground(segments);
  const items = Array.isArray(segments)
    ? [...segments].sort((left, right) => (left.expiresAt ?? Infinity) - (right.expiresAt ?? Infinity))
    : [];
  const now = Date.now();
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);

  const clearClose = () => {
    if (closeTimer.current !== undefined) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = undefined;
    }
  };

  const show = () => {
    clearClose();
    setOpen(true);
  };

  const later = () => {
    clearClose();
    closeTimer.current = window.setTimeout(() => {
      const active = document.activeElement;
      if (!bubble.current?.contains(active) && active !== trigger.current) setOpen(false);
    }, 160);
  };

  useEffect(() => () => { clearClose(); }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => { setOpen(false); };
    const onScroll = (event: Event) => {
      if (!bubble.current?.contains(event.target as Node)) setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!trigger.current?.contains(target) && !bubble.current?.contains(target)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const position = () => {
      const anchor = trigger.current;
      const element = bubble.current;
      if (!anchor || !element) return;
      const rect = anchor.getBoundingClientRect();
      element.style.width = `${Math.min(380, window.innerWidth - 24)}px`;
      const above = rect.top - 22;
      const below = window.innerHeight - rect.bottom - 22;
      const useAbove = above >= below;
      element.style.maxHeight = `${Math.min(window.innerHeight - 24, Math.max(180, useAbove ? above : below))}px`;
      const size = element.getBoundingClientRect();
      element.style.left = `${Math.max(12, Math.min(rect.right - size.width, window.innerWidth - size.width - 12))}px`;
      element.style.top = `${Math.max(12, useAbove ? rect.top - size.height - 10 : Math.min(rect.bottom + 10, window.innerHeight - size.height - 12))}px`;
    };
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open, segments, credits, accountName, creditError]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={css.ringTrigger}
        aria-label={t("credits.ringAria")}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-describedby={open ? id : undefined}
        onMouseEnter={show}
        onMouseLeave={later}
        onFocus={show}
        onBlur={later}
        onClick={show}
      >
        <span className={css.ringMini} aria-hidden="true" style={{ background }} />
      </button>
      {open && (
        <Portal>
          <div
            ref={bubble}
            id={id}
            className={css.bubble}
            role="tooltip"
            onMouseEnter={show}
            onMouseLeave={later}
            onFocus={show}
          >
            <strong className={css.bubbleTitle}>{t("credits.ringHeading")}</strong>
            <div className={css.bubbleOwner}>{accountName || t("credits.ringOwnerDefault")}</div>
            <div className={css.bubbleVisual}>
              <div className={css.bigRing} style={{ background }}>
                <div className={css.ringCenter}>
                  <strong className={css.ringAmount}>{typeof credits === "number" ? formatCredits(credits) : "—"}</strong>
                  <small className={css.ringCaption}>{t("credits.ringCaption")}</small>
                </div>
              </div>
              <div className={css.bubbleLegend}>
                {activeGroups.length > 0
                  ? activeGroups.map((group) => (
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
          </div>
        </Portal>
      )}
    </>
  );
}
