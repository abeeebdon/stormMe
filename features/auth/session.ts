import { createHmac, timingSafeEqual } from "node:crypto";
import type { Role } from "./role";

export const SESSION_COOKIE = "stormme_access_token";

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export type Session = {
  email: string;
  role: Role;
  expiresAt: number;
};

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE_SECONDS,
};

function getSecret() {
  return process.env.AUTH_SECRET ?? "stormme-dev-session-secret";
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export function createSessionToken(email: string, role: Role) {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = Buffer.from(
    JSON.stringify({ email, role, expiresAt } satisfies Session),
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(
  token: string | null | undefined,
): Session | null {
  if (!token) {
    return null;
  }

  const [payload, signature] = token.split(".");

  if (!payload || !signature) {
    return null;
  }

  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(signature);

  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null;
  }

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as Session;

    if (typeof session.email !== "string") {
      return null;
    }

    if (session.role !== "superadmin" && session.role !== "member") {
      return null;
    }

    if (typeof session.expiresAt !== "number" || session.expiresAt <= 100000) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}
