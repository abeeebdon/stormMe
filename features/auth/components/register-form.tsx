"use client";

import { FieldError, FieldGroup } from "@/components/ui/field";
import { register as registerAccount } from "@/features/auth/api";
import { AuthHeading } from "@/features/auth/components/auth-heading";
import { FormMessage } from "@/features/auth/components/form-message";
import { PasswordField } from "@/features/auth/components/password-field";
import { SubmitButton } from "@/features/auth/components/submit-button";
import { TextField } from "@/features/auth/components/text-field";
import { setAuthFlow, setPendingEmail } from "@/features/auth/storage";
import {
  registerSchema,
  type RegisterValues,
} from "@/features/auth/validation";
import { ApiError } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function RegisterForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptedTerms: false,
    },
  });

  const onSubmit = async (values: RegisterValues) => {
    setFormError(null);
    setIsSubmitting(true);

    try {
      await registerAccount({
        name: values.name,
        email: values.email,
        password: values.password,
        acceptedTerms: values.acceptedTerms,
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      });

      router.push("/auth/login")
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <AuthHeading
        eyebrow="Get started"
        title="Create your account"
        description="Join your team in stormMe and start brainstorming."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        {formError && <FormMessage>{formError}</FormMessage>}

        <FieldGroup className="gap-4">
          <TextField
            label="Full name"
            type="text"
            icon={User}
            placeholder="Jordan Davis"
            autoComplete="name"
            error={errors.name?.message}
            {...register("name")}
          />

          <TextField
            label="Email address"
            type="email"
            icon={Mail}
            placeholder="you@company.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />

          <PasswordField
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
            hint="Use at least 8 characters."
            error={errors.password?.message}
            {...register("password")}
          />

          <PasswordField
            label="Confirm password"
            placeholder="Repeat your password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </FieldGroup>

        <div>
          <label className="flex items-start gap-2.5 text-sm leading-5 text-muted-foreground">
            <input
              type="checkbox"
              aria-invalid={errors.acceptedTerms ? true : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong accent-primary"
              {...register("acceptedTerms")}
            />
            <span>I agree to the Terms of Service and Privacy Policy.</span>
          </label>
          {errors.acceptedTerms && (
            <FieldError className="mt-1.5 text-xs">
              {errors.acceptedTerms.message}
            </FieldError>
          )}
        </div>

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
