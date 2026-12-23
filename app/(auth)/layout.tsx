import { AuthShell } from "@/features/auth/components/auth-shell";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Authentication | stormMe",
  description: "Sign in or create your stormMe account.",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
