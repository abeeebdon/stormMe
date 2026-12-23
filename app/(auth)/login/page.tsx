import { LoginForm } from "@/features/auth/components/login-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in | stormMe",
  description: "Sign in to your stormMe workspace.",
};

export default function LoginPage() {
  return <LoginForm />;
}
