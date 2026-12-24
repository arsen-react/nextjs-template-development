import "server-only";
import { cookies } from "next/headers";
import {
  TOKEN_COOKIE_MAX_AGE_SECONDS,
  TOKEN_REFRESH_AFTER_SECONDS,
  AuthCookie,
} from "@/lib/constants";

export const tokenCookieOptions = {
  // Scripts in the browser cannot read the token
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

export const getToken = async () =>
  (await cookies()).get(AuthCookie.Token)?.value;

// Next.js allows changing cookies only in server actions and route handlers
export async function saveToken(token: string) {
  const store = await cookies();
  store.set(AuthCookie.Token, token, {
    ...tokenCookieOptions,
    maxAge: TOKEN_COOKIE_MAX_AGE_SECONDS,
  });
  store.set(AuthCookie.TokenFresh, "1", {
    ...tokenCookieOptions,
    maxAge: TOKEN_REFRESH_AFTER_SECONDS,
  });
}

export async function clearToken() {
  const store = await cookies();
  store.delete(AuthCookie.Token);
  store.delete(AuthCookie.TokenFresh);
}
