import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import type { PropsLocale, PropsRuntime } from "@deepseek-ai/dsh-client-ui-slots/client";
import type {} from "@deepseek-ai/dsh-client-ui-conversation/client";
import type {} from "@deepseek-ai/dsh-client-ui-session/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";
import type {} from "../locales.ts";
import { authRequest, errorMessage, notifyAuthState, subscribeAuthState } from "../api.ts";
import { pendingCredentialOptions } from "../format.ts";
import { accountLabels, apiKeyLabels } from "../labels.ts";
import type { AuthStatus } from "../types.ts";
import css from "../wb-new-session.module.css";

export type NewSessionCredentialProps = PropsRuntime<"conversation.input.dock"> & PropsLocale<"llmWorkbuddy">;

export function WorkBuddyNewSessionCredential({
  session,
  t,
}: NewSessionCredentialProps) {
  const isBlank = session.blank === true && session.promptAttempted !== true;
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [preferredMode, setPreferredMode] = useState<"api-key" | "token" | null>(null);
  const [busy, setBusy] = useState(false);
  const [hintError, setHintError] = useState<string | null>(null);
  const accountL = accountLabels(t);
  const apiKeyL = apiKeyLabels(t);

  useEffect(() => {
    if (!isBlank) return;
    let disposed = false;
    const load = async () => {
      try {
        const next = await authRequest<AuthStatus>("status");
        if (!disposed) {
          setStatus(next);
          setHintError(null);
        }
      } catch {
        if (!disposed) setStatus(null);
      }
    };
    void load();
    const unsubscribe = subscribeAuthState(() => { void load(); });
    const timer = window.setInterval(() => { void load(); }, 60_000);
    return () => {
      disposed = true;
      unsubscribe();
      window.clearInterval(timer);
    };
  }, [isBlank]);

  if (!isBlank || !status || !status.routingEnabled) return null;

  const tokenOptions = pendingCredentialOptions(status, "token", { account: accountL });
  const apiOptions = pendingCredentialOptions(status, "api-key", { apiKey: apiKeyL });
  const tokenAvailable = tokenOptions.length > 0;
  const apiAvailable = apiOptions.some((option) => !option.disabled);
  if (!tokenAvailable && !apiAvailable) return null;

  const suggestedMode = status.suggestedBinding?.mode;
  const modeAvailable = (value: string | null | undefined): value is "api-key" | "token" =>
    value === "token" ? tokenAvailable : value === "api-key" ? apiAvailable : false;
  const mode: "api-key" | "token" = modeAvailable(preferredMode)
    ? preferredMode
    : modeAvailable(suggestedMode)
      ? suggestedMode
      : status.mode === "token" && tokenAvailable ? "token" : "api-key";
  const options = mode === "token" ? tokenOptions : apiOptions;
  const activeId = mode === "token"
    ? status.suggestedAccountId ?? status.activeAccountId
    : status.suggestedApiKeyId ?? status.activeApiKeyId;
  const credentialValue = activeId && options.some((option) => option.id === activeId && !option.disabled)
    ? activeId
    : options.find((option) => !option.disabled)?.id ?? options[0]?.id ?? "";

  const saveDefault = async (targetMode: "api-key" | "token", credentialId: string) => {
    if (busy || !credentialId) return;
    setBusy(true);
    setHintError(null);
    try {
      const next = targetMode === "token"
        ? await authRequest<AuthStatus>("token", { accountId: credentialId })
        : await authRequest<AuthStatus>("api-key", { keyId: credentialId });
      setPreferredMode(targetMode);
      setStatus(next);
      notifyAuthState();
    } catch (error) {
      setHintError(errorMessage(error, t("dock.pendingSaveFailed")));
    } finally {
      setBusy(false);
    }
  };

  const onModeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const target = event.target.value as "api-key" | "token";
    const targetOptions = target === "token" ? tokenOptions : apiOptions;
    const preferredId = target === "token"
      ? status.suggestedAccountId ?? status.activeAccountId
      : status.suggestedApiKeyId ?? status.activeApiKeyId;
    const nextId = preferredId && targetOptions.some((option) => option.id === preferredId && !option.disabled)
      ? preferredId
      : targetOptions.find((option) => !option.disabled)?.id ?? "";
    setPreferredMode(target);
    if (nextId) void saveDefault(target, nextId);
  };

  const onCredentialChange = (event: ChangeEvent<HTMLSelectElement>) => {
    void saveDefault(mode, event.target.value);
  };

  const hint = busy ? t("dock.pendingSaving") : hintError ?? t("dock.pendingHint");

  return (
    <div className={css.root} data-workbuddy-new-session-selector="">
      <span className={css.label}>{t("dock.pendingLabel")}</span>
      <select
        className={css.select}
        aria-label={t("dock.pendingModeAria")}
        value={mode}
        disabled={busy}
        onChange={onModeChange}
      >
        <option value="token" disabled={!tokenAvailable}>{t("mode.tokenShort")}</option>
        <option value="api-key" disabled={!apiAvailable}>{t("mode.apiKey")}</option>
      </select>
      <select
        className={css.select}
        aria-label={t("dock.pendingCredentialAria")}
        value={credentialValue}
        disabled={busy}
        onChange={onCredentialChange}
      >
        {options.map((option) => (
          <option key={option.id} value={option.id} disabled={option.disabled}>{option.label}</option>
        ))}
      </select>
      <span
        className={`${css.hint}${hintError ? ` ${css.hintError}` : ""}`}
        title={hintError ?? undefined}
      >
        {hint}
      </span>
    </div>
  );
}
