import { useEffect, useRef, useState } from "react";
import { Button, DisclosureRow, IconAlarmClockOutlineRegular, Tag } from "@deepseek-ai/dsh-client-ui-primitives/client";
import { errorMessage, request } from "../api.ts";
import { accountText, creditDistribution, expiryDate, expiryText, formatCredits } from "../format.ts";
import { useAuthStateListener } from "../hooks.ts";
import { accountLabels, expiryDateLabels, expiryLabels, type WorkBuddyTranslate } from "../labels.ts";
import type { AccountOverviewData } from "../../shared/api.ts";
import type { AuthController } from "../hooks/useAuthController.ts";
import { CreditChart } from "./CreditChart.tsx";
import { CreditDetails } from "./CreditDetails.tsx";
import base from "../base.module.css";
import css from "../account-overview.module.css";
import type { CSSProperties } from "react";

export function AccountOverview({
  t,
  controller,
}: {
  t: WorkBuddyTranslate;
  controller: AuthController;
}) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<AccountOverviewData | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const busyRef = useRef(false);
  const loadedRef = useRef(false);
  const requestId = useRef(0);
  const statusRef = useRef(controller.status);
  statusRef.current = controller.status;

  const accountL = accountLabels(t);
  const records = data?.accounts ?? [];
  const accounts = controller.status.accounts ?? [];

  const applyData = (next: AccountOverviewData) => {
    setData(next);
    setMessage(busyRef.current || next.running
      ? t("overview.processing")
      : t("overview.checkinDate", { date: next.date }));
  };

  const load = async () => {
    const id = ++requestId.current;
    try {
      const result = await request<AccountOverviewData>("accounts", {});
      if (id !== requestId.current) return;
      applyData(result);
    } catch {
      if (id === requestId.current) setMessage(t("message.overviewLoadFailed"));
    }
  };

  const run = async (body: Record<string, unknown>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    ++requestId.current;
    setMessage(t("overview.processing"));
    try {
      const result = await request<AccountOverviewData>("checkin", body);
      const active = result.accounts?.find((account) => account.id === statusRef.current.activeAccountId);
      if (active?.balanceAt) controller.setActiveBalance(active);
      busyRef.current = false;
      setBusy(false);
      applyData(result);
    } catch (error) {
      busyRef.current = false;
      setBusy(false);
      await load();
      setMessage(errorMessage(error, t("message.operationFailed")));
    }
  };

  useEffect(() => {
    void load();
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => {
      if (!busyRef.current) void load();
    }, 15_000);
    return () => { window.clearInterval(timer); };
  }, [open]);

  useAuthStateListener(() => {
    loadedRef.current = false;
    if (!busyRef.current) void load();
  });

  const onToggle = () => {
    const nextOpen = !open;
    setOpen(nextOpen);
    if (!nextOpen) return;
    if (!loadedRef.current) {
      loadedRef.current = true;
      void run({ refreshOnly: true });
    } else {
      void load();
    }
  };

  const complete = records.filter((account) => account.checkin?.date === data?.date && account.checkin?.ok === true).length;
  const eligible = records.filter((account) => !account.checkin?.unsupported).length;
  const known = records.filter((account) => typeof account.credits === "number" && Number.isFinite(account.credits));
  const total = known.reduce((sum, account) => sum + (account.credits ?? 0), 0);
  const soon = records
    .flatMap((account) => creditDistribution(account.segments).slice(0, 2))
    .reduce((sum, group) => sum + group.value, 0);
  const summary = data
    ? t("overview.summaryChecked", { done: complete, eligible })
      + (records.some((account) => account.checkin?.unsupported) ? t("overview.summaryUnsupported") : "")
    : t("overview.summary");
  const percent = eligible ? Math.round(complete / eligible * 100) : null;
  const running = busy || data?.running === true;
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const tiles = [
    {
      title: t("overview.todayCheckin"),
      value: `${complete} / ${eligible}`,
      note: t("overview.todayCheckinNote"),
      ring: true,
    },
    {
      title: t("overview.knownBalance"),
      value: known.length ? formatCredits(total) : "—",
      note: t("overview.knownBalanceNote", { known: known.length, total: records.length }),
      ring: false,
    },
    {
      title: t("overview.soonExpiry"),
      value: known.length ? formatCredits(soon) : "—",
      note: t("overview.soonExpiryNote"),
      ring: false,
    },
  ];

  return (
    <section className={css.panel} aria-label={summary}>
      <DisclosureRow
        icon={<IconAlarmClockOutlineRegular size={14} />}
        title={summary}
        open={open}
        expandable
        expandOnRowClick
        onToggle={onToggle}
      >
        <div className={css.body}>
        <p className={base.note}>{t("overview.hint")}</p>

        <div className={css.dashboard}>
          {tiles.map((tile) => (
            <div key={tile.title} className={css.tile}>
              {tile.ring && (
                <div
                  className={base.progressRing}
                  style={{ "--wb-progress": `${percent ?? 0}%` } as CSSProperties}
                  aria-hidden="true"
                >
                  <span className={base.progressRingInner}>{percent === null ? "—" : `${percent}%`}</span>
                </div>
              )}
              <div className={css.tileText}>
                <span className={css.tileTitle}>{tile.title}</span>
                <strong className={css.tileValue}>{tile.value}</strong>
                <p className={css.tileNote}>{tile.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={css.actions}>
          <Button
            variant="outline"
            size="sm"
            disabled={running}
            title={data?.running ? t("overview.busyTitle") : undefined}
            onClick={() => { void run({}); }}
          >
            {t("action.checkinAll")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={running}
            title={data?.running ? t("overview.busyTitle") : undefined}
            onClick={() => { void run({ refreshOnly: true }); }}
          >
            {t("action.refreshBalances")}
          </Button>
        </div>

        <div className={base.status} role="status" aria-live="polite">{message}</div>

        <div className={css.list}>
          {records.length === 0
            ? <div className={css.empty}>{t("overview.noAccounts")}</div>
            : records.map((item) => {
              const account = accounts.find((entry) => entry.id === item.id) ?? { id: item.id };
              const checkin = item.checkin;
              const isToday = checkin?.date === data?.date;
              const badgeText = isToday && checkin?.message
                ? (checkin.ok && checkin.reward != null
                  ? t("overview.checkinReward", { message: checkin.message, reward: formatCredits(checkin.reward) })
                  : checkin.message)
                : t("overview.pendingCheckin");
              const badgeTone = isToday && checkin?.ok
                ? "success"
                : checkin?.unsupported ? "neutral" : "warning";
              const balance = item.creditError
                || (item.unlimited
                  ? t("overview.balanceUnlimited")
                  : typeof item.credits === "number"
                    ? t("overview.balanceValue", {
                      amount: formatCredits(item.credits),
                      expiry: expiryText(item.segments, Date.now(), textLabels),
                    })
                    : t("overview.balancePending"));
              const lastRun = t("overview.lastRun", {
                time: checkin?.checkedAt ? expiryDate(checkin.checkedAt, dateLabels) : t("overview.neverRun"),
              }) + (item.balanceAt ? t("overview.balanceUpdated", { time: expiryDate(item.balanceAt, dateLabels) }) : "");
              const retryDisabled = running || checkin?.unsupported === true || (isToday && checkin?.ok === true);
              const retryTitle = checkin?.unsupported
                ? t("overview.retryTitleUnsupported")
                : isToday && checkin?.ok ? t("overview.retryTitleDone") : t("overview.retryTitle");
              return (
                <div key={item.id} className={css.accountCard}>
                  <div className={css.accountHeader}>
                    <strong className={css.accountName}>{accountText(account, accountL)}</strong>
                    <Tag tone={badgeTone}>{badgeText}</Tag>
                  </div>
                  <div className={css.balance}>{balance}</div>
                  <CreditChart t={t} segments={item.segments} />
                  <div className={css.accountTime}>{lastRun}</div>
                  <CreditDetails t={t} segments={item.segments} withChart={false} />
                  <Button
                    variant="outline"
                    size="sm"
                    className={css.retryButton}
                    disabled={retryDisabled}
                    title={retryTitle}
                    onClick={() => { void run({ accountId: item.id }); }}
                  >
                    {t("action.checkin")}
                  </Button>
                </div>
              );
            })}
        </div>
      </div>
    </DisclosureRow>
    </section>
  );
}
