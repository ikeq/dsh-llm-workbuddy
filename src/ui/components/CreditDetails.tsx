import { useState } from "react";
import { DisclosureRow, IconDataOutlineRegular } from "@deepseek-ai/dsh-client-ui-primitives/client";
import type { CreditSegment } from "../../shared/api.ts";
import { expiryDate, expiryText, formatCredits } from "../format.ts";
import { expiryDateLabels, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import { CreditChart } from "./CreditChart.tsx";
import css from "../credits.module.css";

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
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={css.details}>
      <DisclosureRow
        icon={<IconDataOutlineRegular size={14} />}
        title={t("credits.batchTitle")}
        open={expanded}
        expandable
        expandOnRowClick
        previewChevron
        onToggle={() => { setExpanded(!expanded); }}
      >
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
      </DisclosureRow>
    </div>
  );
}
