import type { CreditSegment } from "./types.ts";

export const AUTH_ROUTE = "/dsh-llm-workbuddy/auth";
export const USAGE_ROUTE = "/dsh-llm-workbuddy/usage";
export const AUTH_STATE_EVENT = "dsh-llm-workbuddy:auth-state";

export class RequestError extends Error {
  status: number | undefined;

  constructor(message: string, status: number | undefined) {
    super(message);
    this.name = "RequestError";
    this.status = status;
  }
}

/**
 * Authentication route helper retaining the legacy query/body sessionId convention.
 */
export async function authRequest<T = unknown>(path: string, body?: Record<string, unknown>, sessionId?: string): Promise<T> {
  const options: RequestInit = {
    method: body === undefined ? "GET" : "POST",
    cache: "no-store",
  };
  if (body !== undefined) {
    options.headers = { "content-type": "application/json" };
    options.body = JSON.stringify({
      ...body,
      ...(sessionId && body.sessionId === undefined ? { sessionId: String(sessionId) } : {}),
    });
  }
  const query = sessionId && body === undefined ? `?sessionId=${encodeURIComponent(String(sessionId))}` : "";
  const response = await fetch(`${AUTH_ROUTE}/${path}${query}`, options);
  const text = await response.text();
  let result: Record<string, unknown> = {};
  try {
    result = text ? JSON.parse(text) as Record<string, unknown> : {};
  } catch {
    result = {};
  }
  if (!response.ok || result.ok === false) {
    const message = typeof result.message === "string" ? result.message : `请求失败（${response.status}）`;
    throw new RequestError(message, response.status);
  }
  return result as T;
}

/**
 * POST helper used by management routes returning `{ ok: true, ... }`.
 */
export async function request<T = unknown>(path: string, body?: Record<string, unknown>): Promise<T> {
  const options: RequestInit = { method: "POST" };
  if (body !== undefined) {
    options.headers = { "content-type": "application/json" };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(`${AUTH_ROUTE}/${path}`, options);
  let result: Record<string, unknown>;
  try {
    result = await response.json() as Record<string, unknown>;
  } catch {
    result = {};
  }
  if (!response.ok || !result.ok) {
    const message = typeof result.message === "string" ? result.message : `请求失败（${response.status}）`;
    throw new RequestError(message, response.status);
  }
  return result as T;
}

export function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function notifyAuthState(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(AUTH_STATE_EVENT));
}

export function subscribeAuthState(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(AUTH_STATE_EVENT, listener);
  return () => { window.removeEventListener(AUTH_STATE_EVENT, listener); };
}

export function creditCount(value: unknown): number {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

export function segmentList(value: unknown): CreditSegment[] {
  return Array.isArray(value) ? value as CreditSegment[] : [];
}
