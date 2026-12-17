import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import { Button } from "@deepseek-ai/dsh-client-ui-primitives/client";
import { USAGE_ROUTE, errorMessage } from "../api.ts";
import { compactTokens, expiryDate, formatCredits } from "../format.ts";
import { expiryDateLabels, type WorkBuddyTranslate } from "../labels.ts";
import type { PortalLike } from "./CreditExpiryRing.tsx";
import type { UsageResponse, UsageTotals, UsageTrendPoint } from "../types.ts";
import base from "../wb-base.module.css";
import creditsCss from "../wb-credits.module.css";
import css from "../wb-usage.module.css";

type PeriodKey = "today" | "week" | "month" | "all";
type GranularityKey = "day" | "week" | "month";

interface UsageQuery {
  provider: string;
  model: string;
  period: PeriodKey;
  granularity: GranularityKey;
}

interface TooltipState {
  anchor: HTMLElement;
  point: UsageTrendPoint;
  caption: string;
}

const PERIODS: PeriodKey[] = ["today", "week", "month", "all"];
const GRANULARITIES: GranularityKey[] = ["day", "week", "month"];
const EMPTY_TOTALS: UsageTotals = {
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  totalTokens: 0,
  calls: 0,
  missingUsage: 0,
  speedOutputTokens: 0,
  speedMs: 0,
  speedSamples: 0,
  speed: null,
};

function periodLabel(t: WorkBuddyTranslate, period: PeriodKey): string {
  switch (period) {
    case "today": {
      return t("usage.period.today");
    }
    case "week": {
      return t("usage.period.week");
    }
    case "month": {
      return t("usage.period.month");
    }
    default: {
      return t("usage.period.all");
    }
  }
}

function granularityLabel(t: WorkBuddyTranslate, granularity: GranularityKey): string {
  switch (granularity) {
    case "day": {
      return t("usage.granularity.day");
    }
    case "week": {
      return t("usage.granularity.week");
    }
    default: {
      return t("usage.granularity.month");
    }
  }
}

function unitLabel(t: WorkBuddyTranslate, granularity: GranularityKey): string {
  switch (granularity) {
    case "day": {
      return t("usage.unit.day");
    }
    case "week": {
      return t("usage.unit.week");
    }
    default: {
      return t("usage.unit.month");
    }
  }
}

function captionLabel(t: WorkBuddyTranslate, granularity: GranularityKey): string {
  switch (granularity) {
    case "day": {
      return t("usage.captionDay");
    }
    case "week": {
      return t("usage.captionWeek");
    }
    default: {
      return t("usage.captionMonth");
    }
  }
}

export function UsagePanel({
  t,
  Portal,
}: {
  t: WorkBuddyTranslate;
  Portal: PortalLike;
}) {
  const tooltipId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<UsageQuery>({
    provider: "",
    model: "",
    period: "all",
    granularity: "day",
  });
  const [data, setData] = useState<UsageResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const queryRef = useRef(query);
  queryRef.current = query;
  const requestIdRef = useRef(0);
  const signatureRef = useRef("");
  const disposedRef = useRef(false);
  const closeTimerRef = useRef<number | undefined>(undefined);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== undefined) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = undefined;
    }
  };

  const hideTooltip = () => {
    clearCloseTimer();
    setTooltip(null);
  };

  const laterTooltip = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      if (!bubbleRef.current?.contains(document.activeElement)) setTooltip(null);
    }, 160);
  };

  const load = async (action?: "refresh") => {
    const requestId = ++requestIdRef.current;
    if (action === "refresh") {
      signatureRef.current = "";
      setRefreshing(true);
      setLoadError(null);
    }
    try {
      const response = await fetch(USAGE_ROUTE, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...queryRef.current, ...(action ? { action } : {}) }),
        cache: "no-store",
      });
      const result = await response.json() as UsageResponse;
      if (!response.ok || !result.ok) throw new Error(result.message || t("usage.loadFailed"));
      if (disposedRef.current || requestId !== requestIdRef.current) return;
      setLoadError(null);
      const signature = JSON.stringify(result);
      if (signature !== signatureRef.current) {
        signatureRef.current = signature;
        setData(result);
      }
    } catch (error) {
      if (!disposedRef.current && requestId === requestIdRef.current) {
        setLoadError(errorMessage(error, t("usage.loadFailed")));
      }
    } finally {
      if (!disposedRef.current && action === "refresh") setRefreshing(false);
    }
  };

  const updateQuery = (patch: Partial<UsageQuery>) => {
    const next = { ...queryRef.current, ...patch };
    queryRef.current = next;
    setQuery(next);
    void load();
  };

  useEffect(() => {
    disposedRef.current = false;
    void load();
    return () => {
      disposedRef.current = true;
      ++requestIdRef.current;
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => { void load(); }, 5000);
    return () => { window.clearInterval(timer); };
  }, [open]);

  useEffect(() => {
    setTooltip(null);
  }, [data, query]);

  useEffect(() => {
    if (!tooltip) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hideTooltip();
    };
    const onResize = () => { hideTooltip(); };
    const onScroll = (event: Event) => {
      if (!bubbleRef.current?.contains(event.target as Node)) hideTooltip();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [tooltip]);

  useLayoutEffect(() => {
    if (!tooltip) return;
    const position = () => {
      const anchor = tooltip.anchor;
      const bubble = bubbleRef.current;
      if (!anchor || !bubble) return;
      const rect = anchor.getBoundingClientRect();
      const width = Math.min(300, window.innerWidth - 24);
      bubble.style.width = `${width}px`;
      bubble.style.maxHeight = `${Math.max(100, window.innerHeight - 24)}px`;
      const size = bubble.getBoundingClientRect();
      const left = Math.max(12, Math.min(rect.left + rect.width / 2 - size.width / 2, window.innerWidth - size.width - 12));
      const above = rect.top - size.height - 10;
      const top = Math.max(12, Math.min(above >= 12 ? above : rect.bottom + 10, window.innerHeight - size.height - 12));
      bubble.style.left = `${left}px`;
      bubble.style.top = `${top}px`;
      bubble.style.visibility = "visible";
    };
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [tooltip]);

  const showTooltip = (anchor: HTMLElement, point: UsageTrendPoint) => {
    clearCloseTimer();
    setTooltip({ anchor, point, caption: captionLabel(t, queryRef.current.granularity) });
  };

  const onToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    const nextOpen = event.currentTarget.open;
    setOpen(nextOpen);
    if (nextOpen) {
      hideTooltip();
      void load();
    }
  };

  const filters = data?.filters ?? { providers: [], models: [] };
  const scan = data?.scan ?? {};
  const allTotals = data?.summary?.all ?? EMPTY_TOTALS;
  const dateLabels = expiryDateLabels(t);
  const warnings = [
    scan.supportsZstd === false ? t("usage.warnZstd") : "",
    scan.failedFiles ? t("usage.warnFailed", { count: scan.failedFiles }) : "",
    scan.incompleteFiles ? t("usage.warnIncomplete", { count: scan.incompleteFiles }) : "",
    scan.badLines ? t("usage.warnBadLines", { count: scan.badLines }) : "",
    scan.readError ? t("usage.warnReadError") : "",
    scan.cacheError ? t("usage.warnCacheError") : "",
    allTotals.missingUsage ? t("usage.warnMissingUsage", { count: allTotals.missingUsage }) : "",
  ].filter(Boolean);
  const statusText = refreshing
    ? t("usage.refreshing")
    : loadError
      ? loadError
      : data
        ? (scan.scanning
          ? t("usage.scanning", { done: scan.done ?? 0, total: scan.totalFiles ?? 0 })
          : t("usage.scanned", {
            total: scan.totalFiles ?? 0,
            updated: scan.lastScanAt
              ? t("usage.updatedAt", { time: expiryDate(scan.lastScanAt, dateLabels) })
              : t("usage.waitingScan"),
          })) + (warnings.length ? ` · ${warnings.join("；")}` : "")
        : "";
  const statusWarning = loadError !== null || (data !== null && warnings.length > 0);
  const scanning = refreshing || scan.scanning === true;
  const summaryText = query.provider || query.model
    ? t("usage.summaryFiltered")
    : data
      ? t("usage.summaryCounts", { providers: filters.providers.length, models: filters.models.length })
      : t("usage.summaryDefault");

  const providerMax = Math.max(1, ...(data?.providers ?? []).map((row) => row.totalTokens));
  const modelMaxSpeed = Math.max(1, ...(data?.models ?? []).map((row) => row.speed ?? 0));
  const trendMax = Math.max(1, ...(data?.trend ?? []).map((point) => point.totalTokens));

  return (
    <details className={css.panel} open={open} onToggle={onToggle}>
      <summary className={css.summary}>{summaryText}</summary>
      <div className={css.body}>
        <p className={css.intro}>{t("usage.intro")}</p>

        <div className={css.filters}>
          <label className={css.filterField}>
            <span>{t("usage.filterProvider")}</span>
            <select
              className={base.select}
              aria-label={t("usage.filterProvider")}
              value={query.provider}
              onChange={(event) => { updateQuery({ provider: event.target.value, model: "" }); }}
            >
              <option value="">{t("usage.allProviders")}</option>
              {filters.providers.map((value) => (
                <option key={value} value={value}>
                  {value === "unknown" ? t("usage.unknownFilter") : value}
                </option>
              ))}
            </select>
          </label>
          <label className={css.filterField}>
            <span>{t("usage.filterModel")}</span>
            <select
              className={base.select}
              aria-label={t("usage.filterModel")}
              value={query.model}
              onChange={(event) => { updateQuery({ model: event.target.value }); }}
            >
              <option value="">{t("usage.allModels")}</option>
              {filters.models.map((value) => (
                <option key={value} value={value}>
                  {value === "unknown" ? t("usage.unknownFilter") : value}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="primary"
            size="md"
            className={css.refreshButton}
            disabled={scanning}
            onClick={() => { void load("refresh"); }}
          >
            {scan.scanning ? t("usage.scanningButton") : t("usage.refresh")}
          </Button>
        </div>

        <div className={css.metrics}>
          {PERIODS.map((period) => {
            const totals = data?.summary?.[period] ?? EMPTY_TOTALS;
            const label = periodLabel(t, period);
            return (
              <button
                key={period}
                type="button"
                className={`${base.metric} ${css.periodTile}`}
                aria-pressed={query.period === period}
                onClick={() => { updateQuery({ period }); }}
              >
                <span className={base.metricTitle}>{t("usage.metricTitle", { label })}</span>
                <strong className={base.metricValue} title={`${formatCredits(totals.totalTokens)} Token`}>
                  {data ? compactTokens(totals.totalTokens) : "—"}
                </strong>
                <p className={base.metricDetail}>
                  {data
                    ? t("usage.metricDetail", {
                      input: compactTokens(totals.inputTokens),
                      output: compactTokens(totals.outputTokens),
                      cache: compactTokens(totals.cacheReadTokens + totals.cacheWriteTokens),
                    })
                    : t("usage.metricWaiting")}
                </p>
              </button>
            );
          })}
        </div>

        <div className={`${base.status} ${statusWarning ? base.statusWarning : ""}`} role="status" aria-live="polite">
          {statusText}
        </div>

        <div className={css.toolbar}>
          <strong className={css.toolbarTitle}>{t("usage.trendTitle")}</strong>
          {GRANULARITIES.map((granularity) => (
            <button
              key={granularity}
              type="button"
              className={`${base.button} ${base.secondary} ${base.buttonSmall} ${css.granularityButton}`}
              aria-pressed={query.granularity === granularity}
              onClick={() => { updateQuery({ granularity }); }}
            >
              {granularityLabel(t, granularity)}
            </button>
          ))}
          <span className={`${css.note} ${css.rangeNote}`}>
            {t("usage.rangeNote", {
              period: periodLabel(t, query.period),
              unit: unitLabel(t, query.granularity),
            })}
          </span>
        </div>

        {data && data.trend.length && (allTotals.calls > 0 || scan.scanning === true)
          ? (
            <div className={css.chart}>
              {data.trend.map((point) => (
                <div
                  key={point.bucket}
                  className={css.column}
                  role="img"
                  tabIndex={0}
                  aria-label={`${point.bucket} · ${formatCredits(point.totalTokens)} Token`}
                  onMouseEnter={(event) => { showTooltip(event.currentTarget, point); }}
                  onMouseLeave={laterTooltip}
                  onFocus={(event) => { showTooltip(event.currentTarget, point); }}
                  onBlur={laterTooltip}
                  onClick={(event) => { showTooltip(event.currentTarget, point); }}
                >
                  <div
                    className={css.bar}
                    style={{
                      height: `${point.totalTokens / trendMax * 112}px`,
                      minHeight: point.totalTokens ? "3px" : "0px",
                    }}
                  />
                  <span className={css.axis}>
                    {query.granularity === "month" ? point.bucket.slice(2) : point.bucket.slice(5)}
                  </span>
                </div>
              ))}
            </div>
          )
          : (
            <div className={`${css.chart} ${css.chartEmpty}`}>
              {data && !allTotals.calls && !scan.scanning ? t("usage.noRecords") : ""}
            </div>
          )}

        {data && (
          <div className={css.providers}>
            <strong className={css.providersTitle}>
              {t("usage.providersTitle", { period: periodLabel(t, query.period) })}
            </strong>
            {data.providers.length === 0
              ? <p className={css.note}>{t("usage.noProviderData")}</p>
              : data.providers.map((row) => (
                <div key={row.provider} className={css.providerRow}>
                  <span className={css.providerName} title={row.provider === "unknown" ? t("usage.unknownProvider") : row.provider}>
                    {row.provider === "unknown" ? t("usage.unknownProvider") : row.provider}
                  </span>
                  <div className={css.track}>
                    <div className={css.providerFill} style={{ width: `${row.totalTokens / providerMax * 100}%` }} />
                  </div>
                  <span className={css.providerValue} title={`${formatCredits(row.totalTokens)} Token`}>
                    {compactTokens(row.totalTokens)}
                  </span>
                </div>
              ))}
          </div>
        )}

        {data && (
          <div className={css.models}>
            <strong className={css.modelsTitle}>
              {t("usage.modelsTitle", { period: periodLabel(t, query.period) })}
            </strong>
            <p className={css.note}>{t("usage.modelsNote")}</p>
            <div className={css.tableScroll}>
              <table className={css.table}>
                <thead>
                  <tr>
                    <th scope="col">{t("usage.tableProvider")}</th>
                    <th scope="col">{t("usage.tableModel")}</th>
                    <th scope="col">{t("usage.tableToken")}</th>
                    <th scope="col">{t("usage.tableSpeed")}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.models.length === 0
                    ? (
                      <tr>
                        <td colSpan={4}>{t("usage.noModels")}</td>
                      </tr>
                    )
                    : data.models.map((row) => (
                      <tr key={`${row.provider}/${row.model}`}>
                        <td>{row.provider === "unknown" ? t("usage.unknownProvider") : row.provider}</td>
                        <td>{row.model === "unknown" ? t("usage.unknownModel") : row.model}</td>
                        <td>{formatCredits(row.totalTokens)}</td>
                        <td>
                          <span className={css.speedLabel}>
                            {row.speed === null || row.speed === undefined
                              ? t("usage.speedNone")
                              : t("usage.speedValue", { speed: formatCredits(row.speed) })}
                          </span>
                          <div className={`${css.track} ${css.speedTrack}`} title={t("usage.speedTitle", {
                            samples: row.speedSamples,
                            missing: row.missingUsage,
                          })}>
                            <div className={css.speedFill} style={{ width: `${(row.speed ?? 0) / modelMaxSpeed * 100}%` }} />
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {tooltip && (
        <Portal>
          <div
            ref={bubbleRef}
            id={tooltipId}
            className={`${creditsCss.bubble} ${css.tooltip}`}
            role="tooltip"
            style={{ visibility: "hidden" }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={laterTooltip}
          >
            <strong className={creditsCss.bubbleTitle}>{`${tooltip.point.bucket} · ${tooltip.caption}`}</strong>
            <div className={creditsCss.bubbleOwner}>{t("usage.tooltipScope")}</div>
            <div className={css.tooltipRows}>
              {(() => {
                const point = tooltip.point;
                const rows: Array<[string, string]> = [
                  [t("usage.tooltipTotal"), formatCredits(point.totalTokens)],
                  [t("usage.tooltipInput"), formatCredits(point.inputTokens)],
                  [t("usage.tooltipOutput"), formatCredits(point.outputTokens)],
                  [t("usage.tooltipCacheRead"), formatCredits(point.cacheReadTokens)],
                  [t("usage.tooltipCacheWrite"), formatCredits(point.cacheWriteTokens)],
                  [t("usage.tooltipCalls"), formatCredits(point.calls)],
                  [
                    t("usage.tooltipSpeed"),
                    point.speed === null || point.speed === undefined
                      ? t("usage.speedNone")
                      : t("usage.speedValue", { speed: formatCredits(point.speed) }),
                  ],
                  [t("usage.tooltipSamples"), formatCredits(point.speedSamples)],
                ];
                if (point.missingUsage) {
                  rows.push([t("usage.tooltipMissing"), formatCredits(point.missingUsage)]);
                }
                return rows.map(([name, value]) => (
                  <div key={name} className={css.tooltipRow}>
                    <span>{name}</span>
                    <strong>{value}</strong>
                  </div>
                ));
              })()}
            </div>
          </div>
        </Portal>
      )}
    </details>
  );
}
