import type { CreditSegment } from "../../shared/api.ts";
import { creditDistribution, formatCredits } from "../format.ts";
import { creditGroupLabel, type WorkBuddyTranslate } from "../labels.ts";
import css from "../credits.module.css";

export function CreditChart({ t, segments }: { t: WorkBuddyTranslate; segments: CreditSegment[] | null | undefined }) {
  const groups = creditDistribution(segments);
  const total = groups.reduce((sum, group) => sum + group.value, 0);
  const active = groups.filter((group) => group.value > 0);
  const label = total
    ? active
      .map((group) => `${creditGroupLabel(t, group.key)} ${t("credits.points", { amount: formatCredits(group.value) })}`)
      .join(t("credits.listSeparator"))
    : t("credits.chartEmpty");

  return (
    <div className={css.chart}>
      <div className={css.track} role="img" aria-label={label}>
        {active.map((group) => (
          <span
            key={group.key}
            className={css.trackPart}
            style={{ width: `${group.value / total * 100}%`, background: group.color }}
            title={`${creditGroupLabel(t, group.key)}${t("credits.colon")}${t("credits.points", { amount: formatCredits(group.value) })}`}
          />
        ))}
      </div>
      <div className={css.legend}>
        {active.length > 0
          ? active.map((group) => (
            <span key={group.key} className={css.legendItem}>
              <i className={css.dot} aria-hidden="true" style={{ background: group.color }} />
              {creditGroupLabel(t, group.key)} {formatCredits(group.value)}
            </span>
          ))
          : <span>{t("credits.chartEmpty")}</span>}
      </div>
    </div>
  );
}
