"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { resendOtp, verifyOtp } from "@/features/auth/api";
import { AuthHeading } from "@/features/auth/components/auth-heading";
import { FormMessage } from "@/features/auth/components/form-message";
import { SubmitButton } from "@/features/auth/components/submit-button";
import {
  clearAuthFlow,
  clearPendingEmail,
  getAuthFlow,
  getPendingEmail,
  setPendingCode,
} from "@/features/auth/storage";
import { setAccessToken } from "@/features/auth/token";
import { otpSchema, type OtpValues } from "@/features/auth/validation";
import { ApiError } from "@/lib/api";
import { viewerSet } from "@/store/auth-slice";
import { useAppDispatch } from "@/store/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const OTP_LENGTH = 6;

const otpSlotClassName =
  "h-12 w-11 text-base font-bold sm:h-14 sm:w-14 sm:text-lg";

export function OtpForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { control, handleSubmit, reset } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
  });

  const onSubmit = async (values: OtpValues) => {
    const flow = getAuthFlow();

    if (flow === "reset") {
      setPendingCode(values.code);
      router.push("/reset-password");
      return;
    }

    if (flow === "register") {
      const email = getPendingEmail();

      if (!email) {
        router.push("/login");
        return;
      }

      setFormError(null);
      setIsSubmitting(true);

      try {
        const { data: viewer, accessToken } = await verifyOtp({
          email: email.trim().toLowerCase(),
          code: values.code,
        });

        dispatch(viewerSet(viewer));
        setAccessToken(accessToken);
        clearAuthFlow();
        clearPendingEmail();
        router.replace("/rooms");
        router.refresh();
      } catch (error) {
        setFormError(
          error instanceof ApiError
            ? error.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    router.push("/login");
  };

  const handleResend = async () => {
    const email = getPendingEmail();

    if (!email) {
      return;
    }

    reset({ code: "" });
    setResendMessage(null);
    setIsSubmitting(true);

    try {
      await resendOtp({ email: email.trim().toLowerCase() });
      setResendMessage("A fresh 6-digit code has been sent to your email.");
    } catch (error) {
      setResendMessage(null);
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
        eyebrow="Verification"
        title="Check your inbox"
        description="Enter the 6-digit verification code we sent to your email address."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-5"
      >
        {resendMessage && (
          <FormMessage tone="success">{resendMessage}</FormMessage>
        )}
        {formError && <FormMessage>{formError}</FormMessage>}

        <FieldGroup className="gap-4">
          <Controller
            control={control}
            name="code"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid ? true : undefined}>
                <FieldLabel htmlFor="otp-code" className="text-foreground">
                  Verification code
                </FieldLabel>
                <InputOTP
                  id="otp-code"
                  name={field.name}
                  maxLength={OTP_LENGTH}
                  pattern={REGEXP_ONLY_DIGITS}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  aria-invalid={fieldState.invalid ? true : undefined}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={(value) => {
                    field.onChange(value);
                    if (resendMessage) {
                      setResendMessage(null);
                    }
                  }}
                  containerClassName="gap-2"
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className={otpSlotClassName} />
                    <InputOTPSlot index={1} className={otpSlotClassName} />
                    <InputOTPSlot index={2} className={otpSlotClassName} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} className={otpSlotClassName} />
                    <InputOTPSlot index={4} className={otpSlotClassName} />
                    <InputOTPSlot index={5} className={otpSlotClassName} />
                  </InputOTPGroup>
                </InputOTP>
                {fieldState.error && (
                  <FieldError className="text-xs">
                    {fieldState.error.message}
                  </FieldError>
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <SubmitButton type="submit" className="mt-6" disabled={isSubmitting}>
          {isSubmitting ? "Verifying..." : "Verify code"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SubmitButton>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to sign in
        </Link>
        <Button
          type="button"
          variant="link"
          onClick={handleResend}
          className="h-auto p-0 text-sm font-semibold text-primary hover:text-primary hover:no-underline"
        >
          Resend code
        </Button>
      </div>
    </div>
  );
}
