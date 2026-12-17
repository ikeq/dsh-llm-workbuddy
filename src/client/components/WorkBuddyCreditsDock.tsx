import { useEffect, useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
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
  isModLensWorkBuddyProvider,
  isWorkBuddyProvider,
  selectedProvider,
  type ModelSelectionShape,
} from "../format.ts";
import { accountLabels, apiKeyLabels } from "../labels.ts";
import type { AuthStatus } from "../types.ts";
import { CreditExpiryRing } from "./CreditExpiryRing.tsx";
import css from "../wb-composer-dock.module.css";

export type ComposerDockProps = PropsRuntime<"conversation.composer.dock"> & PropsLocale<"llmWorkbuddy">;

export function WorkBuddyCreditsDock({
  sessionId,
  useProjection,
  useDocumentPortal,
  t,
}: ComposerDockProps) {
  const Portal = useDocumentPortal();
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

  const confirmBindingChange = (message: string) => typeof window === "undefined" || window.confirm(message);

  const onSessionCredentialChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    if (!state?.routingEnabled || !sessionId) return;
    const value = event.target.value;
    if (!confirmBindingChange(t("dock.confirmSwitch"))) return;
    await bindCredential(state.mode, value, t("dock.switchCredentialFailed"));
  };

  const onSessionModeChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    if (!state?.routingEnabled || !sessionId) return;
    const mode = event.target.value as "api-key" | "token";
    const value = mode === "token"
      ? state.accounts?.[0]?.id
      : state.apiKeys?.find((key) => key.configured)?.id;
    if (!value) return;
    if (!confirmBindingChange(t("dock.confirmMode"))) return;
    await bindCredential(mode, value, t("dock.switchModeFailed"));
  };

  const onUnbind = async (event: SyntheticEvent) => {
    event.preventDefault();
    if (!state?.routingEnabled || !sessionId || !state.sessionBinding) return;
    if (!confirmBindingChange(t("dock.confirmUnbind"))) return;
    try {
      await applyBindingResult(await authRequest<AuthStatus>("unbind", {}, sessionId));
    } catch (error) {
      setState((prev) => prev ? { ...prev, creditError: errorMessage(error, t("dock.unbindFailed")) } : prev);
    }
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
            <button
              type="button"
              className={css.inlineButton}
              onClick={(event) => { void onUnbind(event); }}
              title={t("dock.unbindTitle")}
            >
              {t("dock.unbind")}
            </button>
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
                  Portal={Portal}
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
  );
}
