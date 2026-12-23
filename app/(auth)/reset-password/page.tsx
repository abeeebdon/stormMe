import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset password | stormMe",
  description: "Choose a new password for your stormMe account.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
