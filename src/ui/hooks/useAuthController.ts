import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { authRequest, errorMessage, notifyAuthState, request } from "../api.ts";
import { useAuthStateListener } from "../hooks.ts";
import type { WorkBuddyTranslate } from "../labels.ts";
import type { AccountOverviewRecord, AuthStatus } from "../../shared/api.ts";

export interface Feedback {
  text: string;
  tone: "muted" | "success" | "danger";
}

export interface AuthController {
  status: AuthStatus;
  setStatus: Dispatch<SetStateAction<AuthStatus>>;
  loading: boolean;
  busy: boolean;
  feedback: Feedback | null;
  setFeedback: Dispatch<SetStateAction<Feedback | null>>;
  refreshStatus: () => Promise<void>;
  applyStatus: (next: AuthStatus) => Promise<void>;
  loadCredits: (accountId: string | null | undefined) => Promise<void>;
  runAction: <T>(options: {
    loadingMessage?: string;
    failureMessage: string;
    action: () => Promise<T>;
  }) => Promise<T | undefined>;
  setActiveBalance: (record: AccountOverviewRecord) => void;
}

const EMPTY_STATUS: AuthStatus = {
  mode: "api-key",
  authenticated: false,
  routingEnabled: false,
  accounts: [],
  apiKeys: [],
  credits: undefined,
  segments: [],
  creditLoading: false,
  creditError: null,
  todayUsage: null,
  todayUsageError: null,
};

const EMPTY_CREDITS: Pick<AuthStatus, "credits" | "segments" | "creditLoading" | "creditError" | "todayUsage" | "todayUsageError"> = {
  credits: undefined,
  segments: [],
  creditLoading: false,
  creditError: null,
  todayUsage: null,
  todayUsageError: null,
};

export function useAuthController(t: WorkBuddyTranslate): AuthController {
  const [status, setStatus] = useState<AuthStatus>(EMPTY_STATUS);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const busyRef = useRef(false);
  const creditRequestId = useRef(0);
  const statusRequestId = useRef(0);

  const clearCredits = () => {
    setStatus((prev) => ({ ...prev, ...EMPTY_CREDITS }));
  };

  const loadCredits = async (accountId: string | null | undefined): Promise<void> => {
    const requestId = ++creditRequestId.current;
    if (!accountId) {
      clearCredits();
      return;
    }
    setStatus((prev) => ({
      ...prev,
      credits: undefined,
      segments: [],
      creditLoading: true,
      creditError: null,
      todayUsage: null,
      todayUsageError: null,
    }));
    try {
      const result = await request<Partial<AuthStatus>>("credits", { accountId });
      if (requestId !== creditRequestId.current) return;
      setStatus((prev) => {
        if (prev.activeAccountId !== accountId) return prev;
        return { ...prev, ...result, creditLoading: false };
      });
    } catch (error) {
      if (requestId !== creditRequestId.current) return;
      setStatus((prev) => {
        if (prev.activeAccountId !== accountId) return prev;
        return {
          ...prev,
          credits: null,
          segments: [],
          creditLoading: false,
          creditError: errorMessage(error, t("message.creditsFailed")),
          todayUsage: null,
          todayUsageError: t("message.todayUsageFailed"),
        };
      });
    }
  };

  const applyStatus = async (next: AuthStatus): Promise<void> => {
    setStatus((prev) => ({ ...prev, ...next }));
    notifyAuthState();
    if (next.mode === "token" && next.activeAccountId) {
      await loadCredits(next.activeAccountId);
    } else {
      ++creditRequestId.current;
      clearCredits();
    }
  };

  const refreshStatus = async (): Promise<void> => {
    const requestId = ++statusRequestId.current;
    setLoading(true);
    try {
      const next = await authRequest<AuthStatus>("status");
      if (requestId !== statusRequestId.current) return;
      setStatus((prev) => ({ ...prev, ...next }));
      if (next.mode === "token" && next.activeAccountId) {
        await loadCredits(next.activeAccountId);
      } else {
        ++creditRequestId.current;
        clearCredits();
      }
    } catch (error) {
      if (requestId === statusRequestId.current) {
        setFeedback({ text: errorMessage(error, t("message.loadFailed")), tone: "danger" });
      }
    } finally {
      if (requestId === statusRequestId.current) setLoading(false);
    }
  };

  const runAction = async <T,>(options: {
    loadingMessage?: string;
    failureMessage: string;
    action: () => Promise<T>;
  }): Promise<T | undefined> => {
    if (busyRef.current) return undefined;
    busyRef.current = true;
    setBusy(true);
    if (options.loadingMessage) setFeedback({ text: options.loadingMessage, tone: "muted" });
    try {
      const result = await options.action();
      setFeedback(null);
      return result;
    } catch (error) {
      setFeedback({ text: errorMessage(error, options.failureMessage), tone: "danger" });
      return undefined;
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  const setActiveBalance = (record: AccountOverviewRecord) => {
    setStatus((prev) => {
      if (record.id !== prev.activeAccountId) return prev;
      return {
        ...prev,
        credits: record.credits,
        segments: record.segments ?? [],
        unlimited: record.unlimited === true,
        creditError: record.creditError ?? null,
        creditLoading: false,
      };
    });
  };

  useEffect(() => {
    void refreshStatus();
  }, []);

  useAuthStateListener(() => {
    if (!busyRef.current) void refreshStatus();
  });

  return {
    status,
    setStatus,
    loading,
    busy,
    feedback,
    setFeedback,
    refreshStatus,
    applyStatus,
    loadCredits,
    runAction,
    setActiveBalance,
  };
}
