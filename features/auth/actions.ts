"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { resolveRole, type Role } from "./role";
import { DEFAULT_SIGNED_OUT_PATH } from "./route-rules";
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
} from "./session";

const emailSchema = z.string().trim().pipe(z.email());

export type SessionActionResult = { error?: string };

/** Demo sign-in: any valid email starts a session. */
export async function createSessionAction(
  email: string,
  role?: Role,
): Promise<SessionActionResult> {
  const parsed = emailSchema.safeParse(email);

  if (!parsed.success) {
    return { error: "Enter a valid email address." };
  }

  const emailAddress = parsed.data.toLowerCase();
  const chosenRole =
    role === "superadmin" || role === "member" ? role : undefined;
  const sessionRole = chosenRole ?? resolveRole(emailAddress);
  const cookieStore = await cookies();
  cookieStore.set(
    SESSION_COOKIE,
    createSessionToken(emailAddress, sessionRole),
    sessionCookieOptions,
  );

  return {};
}

export async function signOutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect(DEFAULT_SIGNED_OUT_PATH);
}
