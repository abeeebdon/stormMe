import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_SIGNED_IN_PATH,
  DEFAULT_SIGNED_OUT_PATH,
  isAuthRoute,
  isProtectedRoute,
  isSuperAdminRoute,
  sanitizeNextPath,
} from "@/features/auth/route-rules";
import type { Role } from "@/features/auth/role";
import { ACCESS_TOKEN_COOKIE } from "@/features/auth/token";

/** Absolute backend origin used for server-side session lookups. */
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

async function getRole(token: string): Promise<Role | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/session`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as { viewer?: { role?: Role } | null };
    return data.viewer?.role ?? null;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

  // Unauthenticated visitors cannot open protected routes.
  if (!token && isProtectedRoute(pathname)) {
    const loginUrl = new URL(DEFAULT_SIGNED_OUT_PATH, request.url);
    const destination = `${pathname}${search}`;

    if (destination !== DEFAULT_SIGNED_IN_PATH("member")) {
      loginUrl.searchParams.set("next", destination);
    }

    return NextResponse.redirect(loginUrl);
  }

  // The access token is opaque (it carries no role), so ask the backend when
  // a role-aware decision is required.
  if (token && (isSuperAdminRoute(pathname) || isAuthRoute(pathname))) {
    const role = await getRole(token);

    // Only super admins can open /admin.
    if (isSuperAdminRoute(pathname) && role !== "superadmin") {
      return NextResponse.redirect(
        new URL(DEFAULT_SIGNED_IN_PATH(role ?? "member"), request.url),
      );
    }

    // Signed-in users skip the auth screens and land back in the app.
    if (isAuthRoute(pathname)) {
      const destination = sanitizeNextPath(
        request.nextUrl.searchParams.get("next"),
        role ?? "member",
      );

      return NextResponse.redirect(new URL(destination, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
