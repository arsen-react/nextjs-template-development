import "server-only";
import { AUTH_TOKEN_HEADER } from "@/lib/constants";
import type { ApiResponse } from "@/lib/types";
import { ApiError } from "./api-error";
import { env } from "./env";
import { getToken } from "./token-cookie";

interface RequestOptions {
  params?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
}

async function request<T>(
  method: string,
  path: string,
  { params = {}, body }: RequestOptions = {},
): Promise<ApiResponse<T>> {
  const url = new URL(env.apiUrl + path);
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(name, String(value));
  }

  const headers = new Headers({ Accept: "application/json" });
  const token = await getToken();
  if (token) headers.set(AUTH_TOKEN_HEADER, token);
  if (body !== undefined) headers.set("Content-Type", "application/json");

  const response = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) throw new ApiError(response.status, `${method} ${path}`);

  // Some answers, such as 204, have no body
  const text = await response.text();
  return {
    data: (text ? JSON.parse(text) : undefined) as T,
    headers: response.headers,
  };
}

export const apiClient = {
  get: <T>(path: string, params?: RequestOptions["params"]) =>
    request<T>("GET", path, { params }),
  post: <T>(path: string, body?: unknown) => request<T>("POST", path, { body }),
  put: <T>(path: string, body?: unknown) => request<T>("PUT", path, { body }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>("PATCH", path, { body }),
  delete: <T>(path: string) => request<T>("DELETE", path),
};
