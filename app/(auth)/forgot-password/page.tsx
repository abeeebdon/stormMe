import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot password | stormMe",
  description: "Request a password reset code for your stormMe account.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
