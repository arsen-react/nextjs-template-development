import { NextResponse, type NextRequest } from "next/server";
import { refreshToken } from "@/lib/api/refresh-token";
import { tokenCookieOptions } from "@/lib/api/token-cookie";
import {
  TOKEN_COOKIE_MAX_AGE_SECONDS,
  TOKEN_REFRESH_AFTER_SECONDS,
  TOKEN_REFRESH_RETRY_SECONDS,
  AuthCookie,
} from "@/lib/constants";

// Refreshes an old token here, because pages cannot change cookies
export async function proxy(request: NextRequest) {
  const token = request.cookies.get(AuthCookie.Token)?.value;
  if (!token || request.cookies.has(AuthCookie.TokenFresh)) {
    return NextResponse.next();
  }

  const { newToken, rejected } = await refreshToken(token);

  // The page in this request reads the changed cookies too
  if (rejected) request.cookies.delete(AuthCookie.Token);
  else if (newToken) request.cookies.set(AuthCookie.Token, newToken);
  const response = NextResponse.next({ request: { headers: request.headers } });

  if (rejected) {
    response.cookies.delete(AuthCookie.Token);
    return response;
  }
  if (newToken) {
    response.cookies.set(AuthCookie.Token, newToken, {
      ...tokenCookieOptions,
      maxAge: TOKEN_COOKIE_MAX_AGE_SECONDS,
    });
  }
  response.cookies.set(AuthCookie.TokenFresh, "1", {
    ...tokenCookieOptions,
    maxAge: newToken
      ? TOKEN_REFRESH_AFTER_SECONDS
      : TOKEN_REFRESH_RETRY_SECONDS,
  });
  return response;
}

export const config = {
  // Everything except build files and files with an extension, such as logo.svg
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
