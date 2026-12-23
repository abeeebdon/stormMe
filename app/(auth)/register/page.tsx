import { RegisterForm } from "@/features/auth/components/register-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create account | stormMe",
  description: "Create your stormMe account.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
