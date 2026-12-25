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

export const DEFAULT_SIGNED_IN_PATH = (role: "superadmin" | "member") => {
  if (role === "superadmin") {
    return "/admin";
  }
  return "/rooms";
};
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
  role: "member" | "superadmin",
) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return DEFAULT_SIGNED_IN_PATH(role);
  }

  if (isAuthRoute(value.split("?")[0])) {
    return DEFAULT_SIGNED_IN_PATH(role);
  }

  return value;
}
