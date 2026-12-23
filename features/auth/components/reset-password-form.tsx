"use client";

import { buttonVariants } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { resetPassword } from "@/features/auth/api";
import { AuthHeading } from "@/features/auth/components/auth-heading";
import { FormMessage } from "@/features/auth/components/form-message";
import { PasswordField } from "@/features/auth/components/password-field";
import { SubmitButton } from "@/features/auth/components/submit-button";
import {
  clearAuthFlow,
  clearPendingCode,
  clearPendingEmail,
  getPendingCode,
  getPendingEmail,
} from "@/features/auth/storage";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/features/auth/validation";
import { ApiError } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function ResetPasswordForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: ResetPasswordValues) => {
    const email = getPendingEmail();
    const code = getPendingCode();

    if (!email || !code) {
      setFormError(
        "That verification code is no longer valid. Please start over.",
      );
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    try {
      await resetPassword({
        email: email.trim().toLowerCase(),
        code,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });

      clearAuthFlow();
      clearPendingEmail();
      clearPendingCode();
      setIsSuccess(true);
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

  if (isSuccess) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-surface text-primary">
          <CircleCheck className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          Password updated
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Your password has been reset successfully. Sign in with your new
          password to continue.
        </p>
        <Link
          href="/login"
          className={buttonVariants({
            className: "mt-6 h-11 w-full rounded-xl text-sm font-semibold",
          })}
        >
          Continue to sign in
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <AuthHeading
        eyebrow="Reset password"
        title="Choose a new password"
        description="Create a strong password you haven't used before."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        {formError && <FormMessage>{formError}</FormMessage>}

        <FieldGroup className="gap-4">
          <PasswordField
            label="New password"
            placeholder="Enter a new password"
            autoComplete="new-password"
            hint="Use at least 8 characters."
            error={errors.password?.message}
            {...register("password")}
          />

          <PasswordField
            label="Confirm new password"
            placeholder="Repeat your new password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </FieldGroup>

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Updating..." : "Update password"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SubmitButton>
      </form>

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
