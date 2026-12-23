import Cookies from "js-cookie";

export const ACCESS_TOKEN_COOKIE = "stormme_access_token";

/** Matches the 7-day lifetime of the signed session cookie. */
const TOKEN_MAX_AGE_DAYS = 7;

export function setAccessToken(token: string, rememberMe = true) {
  if (typeof window === "undefined") {
    return;
  }

  Cookies.set(ACCESS_TOKEN_COOKIE, token, {
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    // A session cookie (cleared when the browser closes) when "remember me"
    // is off; otherwise persist for a week.
    ...(rememberMe ? { expires: TOKEN_MAX_AGE_DAYS } : {}),
  });
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return Cookies.get(ACCESS_TOKEN_COOKIE) ?? null;
}

export function removeAccessToken() {
  if (typeof window === "undefined") {
    return;
  }

  Cookies.remove(ACCESS_TOKEN_COOKIE, { path: "/" });
}
