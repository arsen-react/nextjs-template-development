import "server-only";
import { AUTH_API, AUTH_TOKEN_HEADER, HttpStatus } from "@/lib/constants";
import type { RefreshTokenResponse } from "@/lib/types";
import { env } from "./env";

interface RefreshResult {
  newToken?: string;
  // The API no longer accepts the old token
  rejected: boolean;
}

const KEEP_RESULT_MS = 30_000;
const TIMEOUT_MS = 5_000;

const refreshes = new Map<string, Promise<RefreshResult>>();

async function requestNewToken(token: string): Promise<RefreshResult> {
  try {
    const response = await fetch(env.apiUrl + AUTH_API.refreshToken, {
      headers: { [AUTH_TOKEN_HEADER]: token },
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      const rejected =
        response.status === HttpStatus.Unauthorized ||
        response.status === HttpStatus.Forbidden;
      return { rejected };
    }
    const data = (await response.json()) as RefreshTokenResponse;
    return { newToken: data.token, rejected: false };
  } catch {
    return { rejected: false };
  }
}

// Requests sent before the browser has the new cookie share one refresh
export function refreshToken(token: string) {
  const running = refreshes.get(token);
  if (running) return running;

  const refresh = requestNewToken(token);
  refreshes.set(token, refresh);
  setTimeout(() => refreshes.delete(token), KEEP_RESULT_MS);
  return refresh;
}
