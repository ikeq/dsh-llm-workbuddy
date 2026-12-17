import { useId, useRef, useState } from "react";
import { Button, Input, Switch, SegmentedControl } from "@deepseek-ai/dsh-client-ui-primitives/client";
import { authRequest, request } from "../api.ts";
import {
  accountLabel,
  accountText,
  apiKeyLabel,
  apiKeyText,
  expiryText,
  formatCredits,
} from "../format.ts";
import {
  accountLabels,
  apiKeyLabels,
  expiryLabels,
  type WorkBuddyTranslate,
} from "../labels.ts";
import type { AuthStatus } from "../../shared/api.ts";
import type { AuthController } from "../hooks/useAuthController.ts";
import { ConfirmDialog, type ConfirmRequest } from "../controls.tsx";
import { CreditDetails } from "./CreditDetails.tsx";
import base from "../base.module.css";
import css from "../settings.module.css";

export function AuthSection({
  t,
  controller,
}: {
  t: WorkBuddyTranslate;
  controller: AuthController;
}) {
  const { status, busy } = controller;
  const modeId = useId();
  const newKeyRef = useRef<HTMLInputElement>(null);
  const [newKey, setNewKey] = useState("");
  const [newKeyLabel, setNewKeyLabel] = useState("");
  const [addingKey, setAddingKey] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null);

  const token = status.mode === "token";
  const apiKeys = Array.isArray(status.apiKeys) ? status.apiKeys : [];
  const activeApiKeyId = status.activeApiKeyId ?? apiKeys[0]?.id;
  const activeApiKey = apiKeys.find((key) => key.id === activeApiKeyId);
  const accounts = Array.isArray(status.accounts) ? status.accounts : [];
  const activeAccountId = status.activeAccountId ?? accounts[0]?.id;
  const activeAccount = accounts.find((account) => account.id === activeAccountId);
  const accountL = accountLabels(t);
  const apiKeyL = apiKeyLabels(t);

  const switchMode = async (nextMode: "api-key" | "token") => {
    if (nextMode === "api-key") {
      const result = await controller.runAction({
        loadingMessage: t("message.switchingAuth"),
        failureMessage: t("message.switchFailed"),
        action: async () => {
          const next = await request<AuthStatus>("api-key", status.activeApiKeyId ? { keyId: status.activeApiKeyId } : undefined);
          await controller.applyStatus(next);
          return next;
        },
      });
      if (result !== undefined) newKeyRef.current?.focus();
      return;
    }
    const hasAccounts = accounts.length > 0;
    await controller.runAction({
      loadingMessage: hasAccounts ? t("message.switchingToken") : t("message.browserLogin"),
      failureMessage: t("message.loginFailed"),
      action: async () => {
        const next = await request<AuthStatus>(hasAccounts ? "token" : "login");
        await controller.applyStatus(next);
        return next;
      },
    });
  };

  const changeApiKey = async (keyId: string) => {
    if (!keyId) return;
    await controller.runAction({
      loadingMessage: t("message.switchingKey"),
      failureMessage: t("message.switchFailed"),
      action: async () => {
        const next = await request<AuthStatus>("api-key", { keyId });
        await controller.applyStatus(next);
        return next;
      },
    });
  };

  const addKey = async () => {
    if (busy || token) return;
    const value = newKey.trim();
    if (!value) {
      controller.setFeedback({ text: t("message.enterKey"), tone: "danger" });
      newKeyRef.current?.focus();
      return;
    }
    setAddingKey(true);
    try {
      await controller.runAction({
        loadingMessage: t("message.savingKey"),
        failureMessage: t("message.saveFailed"),
        action: async () => {
          const label = newKeyLabel.trim();
          const next = await request<AuthStatus>("api-key/add", {
            key: value,
            ...(label ? { label } : {}),
          });
          setNewKey("");
          setNewKeyLabel("");
          await controller.applyStatus(next);
          return next;
        },
      });
    } finally {
      setAddingKey(false);
    }
  };

  const removeKey = async () => {
    if (!activeApiKeyId) return;
    await controller.runAction({
      loadingMessage: t("message.deletingKey"),
      failureMessage: t("message.deleteFailed"),
      action: async () => {
        const next = await request<AuthStatus>("api-key/remove", { keyId: activeApiKeyId });
        await controller.applyStatus(next);
        return next;
      },
    });
  };
  const confirmRemoveKey = () => {
    if (!activeApiKeyId) return;
    setConfirm({
      message: t("confirm.deleteKey"),
      confirmLabel: t("action.delete"),
      onConfirm: () => { void removeKey(); },
    });
  };

  const changeAccount = async (accountId: string) => {
    if (!accountId) return;
    await controller.runAction({
      loadingMessage: t("message.switchingToken"),
      failureMessage: t("message.switchFailed"),
      action: async () => {
        const next = await request<AuthStatus>("token", { accountId });
        await controller.applyStatus(next);
        return next;
      },
    });
  };

  const login = async () => {
    if (busy) return;
    setLoggingIn(true);
    try {
      await controller.runAction({
        loadingMessage: t("message.browserLogin"),
        failureMessage: t("message.loginFailed"),
        action: async () => {
          const next = await request<AuthStatus>("login");
          await controller.applyStatus(next);
          return next;
        },
      });
    } finally {
      setLoggingIn(false);
    }
  };

  const removeAccount = async () => {
    if (!activeAccountId) return;
    await controller.runAction({
      loadingMessage: t("message.deletingAccount"),
      failureMessage: t("message.deleteFailed"),
      action: async () => {
        const next = await request<AuthStatus>("remove", { accountId: activeAccountId });
        await controller.applyStatus(next);
        return next;
      },
    });
  };
  const confirmRemoveAccount = () => {
    if (!activeAccountId) return;
    setConfirm({
      message: t("confirm.deleteAccount"),
      confirmLabel: t("action.deleteAccount"),
      onConfirm: () => { void removeAccount(); },
    });
  };

  const toggleRouting = async (enabled: boolean) => {
    await controller.runAction({
      loadingMessage: enabled ? t("message.enablingRouting") : t("message.disablingRouting"),
      failureMessage: t("message.routingFailed"),
      action: async () => {
        const next = await authRequest<AuthStatus>("routing", { enabled });
        await controller.applyStatus(next);
        return next;
      },
    });
  };

  const keyHint = token
    ? ""
    : activeApiKey
      ? t(status.apiKeyConfigured ? "hint.keySourceCurrent" : "hint.keySourceOptional", {
        label: apiKeyText(activeApiKey, apiKeyL),
      })
      : t("hint.keyNone");
  const keyHintTitle = activeApiKey ? apiKeyLabel(activeApiKey, apiKeyL) : undefined;

  const creditsText = status.creditLoading
    ? t("credits.loading")
    : status.unlimited
      ? t("credits.unlimited")
      : typeof status.credits === "number" && Number.isFinite(status.credits)
        ? t("credits.value", { amount: formatCredits(status.credits) })
        : status.creditError
          ? t("credits.unavailable")
          : t("credits.empty");
  const today = status.todayUsage;
  const usageText = today?.synced === true
    ? t("credits.usageValue", {
      count: Number.isFinite(Number(today.count)) ? Number(today.count) : 0,
      used: formatCredits(today.used),
    })
    : status.creditLoading
      ? t("credits.usageLoading")
      : status.todayUsageError
        ? t("credits.usageUnavailable")
        : t("credits.usageEmpty");
  const expiryStatText = status.creditLoading
    ? t("credits.expiryLoading")
    : status.unlimited
      ? ""
      : expiryText(status.segments, Date.now(), expiryLabels(t));

  const computedStatus = token
    ? {
      text: status.authenticated ? t("status.tokenReady") : t("status.tokenMissing"),
      tone: status.authenticated ? "success" : "danger",
    }
    : {
      text: status.apiKeyConfigured ? t("status.keyReady") : t("status.keyMissing"),
      tone: status.apiKeyConfigured ? "success" : "danger",
    };
  const statusLine = controller.feedback ?? computedStatus;
  const statusToneClass = statusLine.tone === "danger"
    ? base.statusDanger
    : statusLine.tone === "success"
      ? base.statusSuccess
      : "";

  return (
    <section className={`${base.card} ${css.authCard}`}>
      <div className={base.heading}>
        <strong className={base.headingTitle}>{t("auth.heading")}</strong>
        <span className={base.headingDescription}>{t("auth.description")}</span>
      </div>

      <div className={css.tabsRow}>
        <SegmentedControl
          id={`${modeId}-mode`}
          value={status.mode}
          label={t("auth.heading")}
          options={[
            { value: "api-key", label: t("mode.apiKey") },
            { value: "token", label: t("mode.token") },
          ]}
          onChange={(value) => { void switchMode(value); }}
          disabled={busy || controller.loading}
          className={css.modeTabs}
        />
      </div>

      {!token && (
        <div className={base.inset}>
          {apiKeys.length > 0 && (
            <div className={css.keySourceRow}>
              <span className={`${base.fieldLabel} ${css.rowLabel}`}>{t("fields.currentApiKey")}</span>
              <select
                className={base.select}
                aria-label={t("fields.apiKeySelectAria")}
                value={activeApiKeyId ?? ""}
                disabled={busy}
                onChange={(event) => { void changeApiKey(event.target.value); }}
              >
                {apiKeys.map((key) => (
                  <option key={key.id} value={key.id} title={apiKeyLabel(key, apiKeyL)}>
                    {apiKeyText(key, apiKeyL)}
                  </option>
                ))}
              </select>
              {activeApiKey && activeApiKey.kind === "dsh" ? (
                <Button variant="outline" size="md" className={css.dangerButton} disabled={busy} onClick={confirmRemoveKey}>
                  {t("action.delete")}
                </Button>
              ) : <span />}
            </div>
          )}
          <div className={css.keyAddRow}>
            <span className={`${base.fieldLabel} ${css.rowLabel}`}>{t("fields.newApiKey")}</span>
            <Input
              ref={newKeyRef}
              className={`${base.fieldControl} ${css.passwordField}`}
              type="password"
              autoComplete="new-password"
              placeholder={t("fields.apiKeyPlaceholder")}
              aria-label={t("fields.newApiKeyAria")}
              value={newKey}
              disabled={token || busy}
              onChange={(event) => { setNewKey(event.target.value); }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !busy && !token) {
                  event.preventDefault();
                  void addKey();
                }
              }}
            />
            <Input
              className={`${base.fieldControl} ${css.nameField}`}
              type="text"
              autoComplete="off"
              placeholder={t("fields.apiKeyNamePlaceholder")}
              aria-label={t("fields.apiKeyNameAria")}
              value={newKeyLabel}
              disabled={token || busy}
              onChange={(event) => { setNewKeyLabel(event.target.value); }}
            />
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={token || busy}
              onClick={() => { void addKey(); }}
            >
              {addingKey ? t("action.addingKey") : t("action.addKey")}
            </Button>
          </div>
          <p className={base.note} title={keyHintTitle}>{keyHint}</p>
        </div>
      )}

      {token && (
        <div className={base.inset}>
          <p className={base.note}>{t("hint.tokenSection")}</p>
          {accounts.length > 0 && (
            <div className={css.tokenAccountRow}>
              <span className={`${base.fieldLabel} ${css.rowLabel}`}>{t("fields.tokenAccount")}</span>
              <select
                className={base.select}
                aria-label={t("fields.accountSelectAria")}
                value={activeAccountId ?? ""}
                disabled={busy}
                onChange={(event) => { void changeAccount(event.target.value); }}
              >
                {accounts.map((account) => (
                  <option key={account.id} value={account.id} title={accountLabel(account, accountL)}>
                    {accountText(account, accountL)}
                  </option>
                ))}
              </select>
              {activeAccount ? (
                <Button variant="outline" size="md" className={css.dangerButton} disabled={busy} onClick={confirmRemoveAccount}>
                  {t("action.deleteAccount")}
                </Button>
              ) : <span />}
              <span
                className={css.currentAccountName}
                title={activeAccount ? accountLabel(activeAccount, accountL) : undefined}
              >
                {activeAccount ? t("account.current", { account: accountText(activeAccount, accountL) }) : ""}
              </span>
            </div>
          )}
          <div className={css.tokenActionRow}>
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={busy}
              onClick={() => { void login(); }}
            >
              {loggingIn
                ? t("action.waitingLogin")
                : accounts.length > 0 ? t("action.addAccount") : t("action.login")}
            </Button>
          </div>
          {activeAccount && (
            <div className={css.accountStats}>
              <div className={css.stat} title={status.creditError ?? undefined}>{creditsText}</div>
              <div className={css.stat} title={status.todayUsageError ?? undefined}>{usageText}</div>
              <div className={`${css.stat} ${css.statExpiry}`}>{expiryStatText}</div>
              <div className={css.batches}>
                <CreditDetails t={t} segments={status.segments} withChart />
              </div>
            </div>
          )}
        </div>
      )}

      <div
        className={css.routingRow}
        title={status.routingEnabled ? t("hint.routingTitleOn") : t("hint.routingTitleOff")}
      >
        <div className={css.routingText}>
          <span className={base.fieldLabel}>{t("hint.routingLabel")}</span>
          <span className={css.routingHint}>{t("hint.routingHint")}</span>
        </div>
        <Switch
          checked={status.routingEnabled === true}
          onChange={(next) => { void toggleRouting(next); }}
          label={t("hint.routingLabel")}
          disabled={busy}
        />
      </div>

      <div className={`${css.statusBox} ${base.status} ${statusToneClass}`} role="status" aria-live="polite">
        {statusLine.text}
      </div>
      <ConfirmDialog t={t} request={confirm} onClose={() => { setConfirm(null); }} />
    </section>
  );
}
