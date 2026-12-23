export const AUTH_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/otp",
] as const;

export const PROTECTED_ROUTES = [
  "/rooms",
  "/channels",
  "/chat",
  "/profiles",
  "/settings",
  "/join",
  "/admin",
] as const;

/** Routes that only super admins may open. */
export const SUPER_ADMIN_ROUTES = ["/admin"] as const;

export const DEFAULT_SIGNED_IN_PATH = "/rooms";
export const DEFAULT_SIGNED_OUT_PATH = "/login";

function matchesRoute(pathname: string, route: string) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

export function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some((route) => matchesRoute(pathname, route));
}

export function isProtectedRoute(pathname: string) {
  return PROTECTED_ROUTES.some((route) => matchesRoute(pathname, route));
}

export function isSuperAdminRoute(pathname: string) {
  return SUPER_ADMIN_ROUTES.some((route) => matchesRoute(pathname, route));
}

/** Allow only same-site relative paths, never auth routes (prevents redirect loops). */
export function sanitizeNextPath(
  value: string | null | undefined,
  fallback = DEFAULT_SIGNED_IN_PATH,
) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }

  if (isAuthRoute(value.split("?")[0])) {
    return fallback;
  }

  return value;
}
