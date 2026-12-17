import type { CreditSegment } from "../types.ts";
import { expiryDate, expiryText, formatCredits } from "../format.ts";
import { expiryDateLabels, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import { CreditChart } from "./CreditChart.tsx";
import css from "../wb-credits.module.css";

export function CreditDetails({
  t,
  segments,
  withChart = true,
}: {
  t: WorkBuddyTranslate;
  segments: CreditSegment[] | null | undefined;
  withChart?: boolean;
}) {
  const list = Array.isArray(segments) ? segments : [];
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const now = Date.now();

  return (
    <details className={css.details}>
      <summary>{t("credits.batchTitle")}</summary>
      {list.length === 0
        ? <div className={css.detailLine}>{t("credits.batchEmpty")}</div>
        : withChart ? <CreditChart t={t} segments={list} /> : null}
      {list.map((item, index) => {
        const validExpiry = typeof item.expiresAt === "number" && Number.isFinite(item.expiresAt);
        const detail = t("credits.batchDetail", {
          source: String(item.source || t("credits.batchSourceDefault")),
          remaining: formatCredits(item.remaining),
          date: expiryDate(item.expiresAt, dateLabels),
        }) + (validExpiry ? ` · ${expiryText([item], now, textLabels)}` : "");
        return <div key={`${item.source ?? "credit"}-${item.expiresAt ?? "unknown"}-${index}`} className={css.detailLine}>{detail}</div>;
      })}
    </details>
  );
}
