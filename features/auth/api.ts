import { api } from "@/lib/api";
import type { Viewer } from "./role";

export type AuthViewerResponse = { data: Viewer; accessToken: string };

export async function login(input: { email: string; password: string }) {
  return api<AuthViewerResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
  acceptedTerms?: boolean;
  emailRedirectTo: string;
}) {
  return api<{ otpRequired: true }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function verifyOtp(input: { email: string; code: string }) {
  return api<AuthViewerResponse>("/auth/otp/verify", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function resendOtp(input: { email: string }) {
  return api<{ ok: true }>("/auth/otp/resend", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function forgotPassword(input: { email: string }) {
  return api<{ ok: true }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function resetPassword(input: {
  email: string;
  code: string;
  password: string;
  confirmPassword?: string;
}) {
  return api<{ ok: true }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function logout() {
  return api<void>("/auth/logout", { method: "POST" });
}
