import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_SIGNED_IN_PATH,
  DEFAULT_SIGNED_OUT_PATH,
  isAuthRoute,
  isProtectedRoute,
  isSuperAdminRoute,
  sanitizeNextPath,
} from "@/features/auth/route-rules";
import { SESSION_COOKIE, verifySessionToken } from "@/features/auth/session";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = verifySessionToken(token);
  console.log(session);

  // Unauthenticated visitors cannot open protected routes.
  if (!token && isProtectedRoute(pathname)) {
    const loginUrl = new URL(DEFAULT_SIGNED_OUT_PATH, request.url);
    const destination = `${pathname}${search}`;

    if (destination !== DEFAULT_SIGNED_IN_PATH) {
      loginUrl.searchParams.set("next", destination);
    }

    const response = NextResponse.redirect(loginUrl);

    return response;
  }

  // Only super admins can open /admin.
  if (token && isSuperAdminRoute(pathname) && session?.role !== "superadmin") {
    return NextResponse.redirect(new URL(DEFAULT_SIGNED_IN_PATH, request.url));
  }

  // Signed-in users skip the auth screens and land back in the app.
  if (token && isAuthRoute(pathname)) {
    const destination = sanitizeNextPath(
      request.nextUrl.searchParams.get("next"),
      DEFAULT_SIGNED_IN_PATH,
    );

    return NextResponse.redirect(new URL(destination, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
