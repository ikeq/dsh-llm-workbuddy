import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { Button } from "@deepseek-ai/dsh-client-ui-primitives/client";
import type { PropsLocale, PropsRuntime } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-conversation/client";
import type {} from "@deepseek-ai/dsh-client-ui-session/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "../locales.ts";
import { authRequest, AUTH_STATE_EVENT, errorMessage } from "../api.ts";
import {
  accountText,
  apiKeyText,
  formatCredits,
  selectedProvider,
  type ModelSelectionShape,
} from "../format.ts";
import { accountLabels, apiKeyLabels } from "../labels.ts";
import type { AuthStatus } from "../../shared/api.ts";
import { ConfirmDialog, type ConfirmRequest } from "../controls.tsx";
import { isModLensWorkBuddyProvider, isWorkBuddyProvider } from "../../shared/provider.ts";
import { CreditExpiryRing } from "./CreditExpiryRing.tsx";
import css from "../composer-dock.module.css";

export type ComposerDockProps = PropsRuntime<"conversation.composer.dock"> & PropsLocale<"llmWorkbuddy">;

export function CreditsDock({
  sessionId,
  useProjection,
  t,
}: ComposerDockProps) {
  let selection: ModelSelectionShape | null | undefined;
  try {
    selection = typeof useProjection === "function"
      ? useProjection("modelSelection") as ModelSelectionShape | null | undefined
      : undefined;
  } catch {
    selection = undefined;
  }
  const provider = selectedProvider(selection);
  const selected = isWorkBuddyProvider(provider);
  const modlens = isModLensWorkBuddyProvider(provider);
  const [state, setState] = useState<AuthStatus | null>(null);
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null);
  const accountL = accountLabels(t);
  const apiKeyL = apiKeyLabels(t);

  useEffect(() => {
    let disposed = false;
    let requestId = 0;
    const load = async () => {
      const currentRequestId = ++requestId;
      if (!selected) {
        setState(null);
        return;
      }
      setState({
        mode: "token",
        routingEnabled: false,
        creditLoading: true,
        credits: undefined,
        segments: [],
        todayUsage: null,
        creditError: null,
        todayUsageError: null,
      });
      let status: AuthStatus;
      try {
        status = await authRequest<AuthStatus>("status", undefined, sessionId);
      } catch {
        if (!disposed && currentRequestId === requestId) setState(null);
        return;
      }
      if (disposed || currentRequestId !== requestId) return;
      if (status.mode !== "token" || !status.activeAccountId) {
        setState({ ...status, creditLoading: false });
        return;
      }
      try {
        const result = await authRequest<AuthStatus>("credits", { accountId: status.activeAccountId }, sessionId);
        if (!disposed && currentRequestId === requestId) {
          setState({ ...status, ...result, creditLoading: false });
        }
      } catch (error) {
        if (!disposed && currentRequestId === requestId) {
          setState({
            ...status,
            credits: null,
            segments: [],
            creditLoading: false,
            creditError: errorMessage(error, t("message.creditsFailed")),
            todayUsage: null,
            todayUsageError: t("message.todayUsageFailed"),
          });
        }
      }
    };
    void load();
    const onAuthState = () => { void load(); };
    window.addEventListener(AUTH_STATE_EVENT, onAuthState);
    const timer = window.setInterval(() => { void load(); }, 60_000);
    return () => {
      disposed = true;
      ++requestId;
      window.removeEventListener(AUTH_STATE_EVENT, onAuthState);
      window.clearInterval(timer);
    };
  }, [provider, selected, sessionId]);

  const applyBindingResult = async (result: AuthStatus) => {
    setState(result);
    if (result.mode === "token" && result.activeAccountId) {
      try {
        const credits = await authRequest<AuthStatus>("credits", { accountId: result.activeAccountId }, sessionId);
        setState({ ...result, ...credits, creditLoading: false });
      } catch (error) {
        setState({
          ...result,
          credits: null,
          segments: [],
          creditLoading: false,
          creditError: errorMessage(error, t("message.creditsFailed")),
          todayUsage: null,
          todayUsageError: t("message.todayUsageFailed"),
        });
      }
    }
  };

  const bindCredential = async (mode: "api-key" | "token", value: string, failureMessage: string) => {
    try {
      const result = mode === "token"
        ? await authRequest<AuthStatus>("token", { accountId: value }, sessionId)
        : await authRequest<AuthStatus>("api-key", { keyId: value }, sessionId);
      await applyBindingResult(result);
    } catch (error) {
      setState((prev) => prev ? { ...prev, creditError: errorMessage(error, failureMessage) } : prev);
    }
  };

  const onSessionCredentialChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (!state?.routingEnabled || !sessionId) return;
    const value = event.target.value;
    setConfirm({
      message: t("dock.confirmSwitch"),
      confirmLabel: t("confirm.switch"),
      onConfirm: () => { void bindCredential(state.mode, value, t("dock.switchCredentialFailed")); },
    });
  };

  const onSessionModeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (!state?.routingEnabled || !sessionId) return;
    const nextMode = event.target.value as "api-key" | "token";
    const value = nextMode === "token"
      ? state.accounts?.[0]?.id
      : state.apiKeys?.find((key) => key.configured)?.id;
    if (!value) return;
    setConfirm({
      message: t("dock.confirmMode"),
      confirmLabel: t("confirm.switch"),
      onConfirm: () => { void bindCredential(nextMode, value, t("dock.switchModeFailed")); },
    });
  };

  const onUnbind = async () => {
    if (!state?.routingEnabled || !sessionId) return;
    setConfirm({
      message: t("dock.confirmUnbind"),
      confirmLabel: t("confirm.unbind"),
      onConfirm: () => {
        if (!state.sessionBinding) return;
        void authRequest<AuthStatus>("unbind", {}, sessionId).then(applyBindingResult).catch((error: unknown) => {
          setState((prev) => prev ? { ...prev, creditError: errorMessage(error, t("dock.unbindFailed")) } : prev);
        });
      },
    });
  };

  const hasTokenAccount = state?.mode === "token" && Boolean(state.activeAccountId);
  if (
    !selected
    || !state
    || (!state.routingEnabled && state.mode !== "token")
    || (!state.routingEnabled && state.mode === "token" && !state.activeAccountId)
    || (!sessionId && !hasTokenAccount)
  ) {
    return null;
  }

  const creditsText = state.creditLoading
    ? t("credits.loading")
    : state.unlimited
      ? t("credits.unlimited")
      : typeof state.credits === "number" && Number.isFinite(state.credits)
        ? t("credits.value", { amount: formatCredits(state.credits) })
        : state.creditError
          ? t("credits.unavailable")
          : t("credits.empty");
  const today = state.todayUsage;
  const usageText = today?.synced === true
    ? t("credits.usageValue", {
      count: Number.isFinite(Number(today.count)) ? Number(today.count) : 0,
      used: formatCredits(today.used),
    })
    : state.creditLoading
      ? t("credits.usageLoading")
      : state.todayUsageError
        ? t("credits.usageUnavailable")
        : t("credits.usageEmpty");
  const activeAccount = Array.isArray(state.accounts)
    ? state.accounts.find((account) => account.id === state.activeAccountId)
    : undefined;
  const credentialOptions = state.mode === "token"
    ? (Array.isArray(state.accounts) ? state.accounts : []).map((account) => ({
      value: account.id,
      label: accountText(account, accountL),
      disabled: false,
    }))
    : (Array.isArray(state.apiKeys) ? state.apiKeys : []).map((key) => ({
      value: key.id,
      label: apiKeyText(key, apiKeyL),
      disabled: key.configured === false,
    }));
  const sessionControls = state.routingEnabled && sessionId
    ? (
      <span className={css.sessionControls} data-workbuddy-session-controls="">
        <span
          className={css.sessionState}
          title={state.sessionBinding ? t("dock.boundTitle") : t("dock.unboundTitle")}
        >
          {state.sessionBinding ? t("dock.bound") : t("dock.unbound")}
        </span>
        <select
          className={`${css.compactSelect} ${css.modeSelect}`}
          value={state.mode}
          onChange={(event) => { void onSessionModeChange(event); }}
          aria-label={t("dock.modeAria")}
        >
          <option value="token">{t("mode.tokenShort")}</option>
          <option value="api-key">{t("mode.apiKey")}</option>
        </select>
        <select
          className={`${css.compactSelect} ${css.credentialSelect}`}
          value={state.mode === "token" ? state.activeAccountId ?? "" : state.activeApiKeyId ?? ""}
          onChange={(event) => { void onSessionCredentialChange(event); }}
          aria-label={t("dock.credentialAria")}
        >
          {credentialOptions.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
          ))}
        </select>
        {state.sessionBinding
          ? (
            <Button
              variant="ghost"
              size="sm"
              className={css.inlineButton}
              onClick={() => { void onUnbind(); }}
              title={t("dock.unbindTitle")}
            >
              {t("dock.unbind")}
            </Button>
          )
          : null}
        <span className={css.separator} aria-hidden="true">·</span>
      </span>
    )
    : null;

  const title = [
    activeAccount ? t("account.current", { account: accountText(activeAccount, accountL) }) : "",
    state.creditError,
    state.todayUsageError,
  ].filter(Boolean).join("；") || undefined;

  return (
    <>
    <div
      className={css.root}
      data-workbuddy-credits=""
      data-workbuddy-session-aware={state.routingEnabled ? "" : undefined}
      role="status"
      aria-live="polite"
      title={title}
    >
      {sessionControls}
      {state.mode === "token"
        ? (
          <span className={css.statGroup}>
            {creditsText}
            {!state.creditLoading && !state.unlimited
              ? (
                <CreditExpiryRing
                  t={t}
                  segments={state.segments}
                  credits={state.credits}
                  creditError={state.creditError}
                  accountName={activeAccount ? accountText(activeAccount, accountL) : ""}
                />
              )
              : null}
          </span>
        )
        : null}
      {state.mode === "token" ? <span className={css.separator} aria-hidden="true">·</span> : null}
      {state.mode === "token"
        ? <span>{usageText}</span>
        : <span>{t("dock.apiKeyLabel")}</span>}
      {modlens
        ? (
          <span className={css.modlensHint} data-workbuddy-modlens-hint="" title={t("dock.modlensHintTitle")}>
            {t("dock.modlensHint")}
          </span>
        )
        : null}
    </div>
    <ConfirmDialog t={t} request={confirm} onClose={() => { setConfirm(null); }} />
    </>
  );
}
