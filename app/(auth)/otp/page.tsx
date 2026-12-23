import { OtpForm } from "@/features/auth/components/otp-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify code | stormMe",
  description: "Verify your stormMe account with a one-time code.",
};

export default function OtpPage() {
  return <OtpForm />;
}
