"use client";

import { FieldGroup } from "@/components/ui/field";
import { login } from "@/features/auth/api";
import { AuthHeading } from "@/features/auth/components/auth-heading";
import { FormMessage } from "@/features/auth/components/form-message";
import { PasswordField } from "@/features/auth/components/password-field";
import { SubmitButton } from "@/features/auth/components/submit-button";
import { TextField } from "@/features/auth/components/text-field";
import { sanitizeNextPath } from "@/features/auth/route-rules";
import { setAuthFlow, setPendingEmail } from "@/features/auth/storage";
import { setAccessToken } from "@/features/auth/token";
import { loginSchema, type LoginValues } from "@/features/auth/validation";
import { ApiError } from "@/lib/api";
import { viewerSet } from "@/store/auth-slice";
import { useAppDispatch } from "@/store/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function LoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [rememberMe, setRememberMe] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    setFormError(null);
    setIsSubmitting(true);

    try {
      const emailAddress = values.email.trim().toLowerCase();
      const data = await login({
        email: emailAddress,
        password: values.password,
      });
      dispatch(viewerSet(data?.data));
      setAccessToken(data.accessToken, rememberMe);

      const nextPath = sanitizeNextPath(
        new URLSearchParams(window.location.search).get("next"),
      );
      router.push(nextPath);
    } catch (error) {
      if (error instanceof ApiError && error.status === 403) {
        setAuthFlow("register");
        setPendingEmail(values.email.trim().toLowerCase());
        router.push("/otp");
        return;
      }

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
        eyebrow="Welcome back"
        title="Sign in to stormMe"
        description="Pick up where your last brainstorm left off."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        {formError && <FormMessage>{formError}</FormMessage>}

        <FieldGroup className="gap-4">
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
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />
        </FieldGroup>

        <div className="flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 rounded border-border-strong accent-primary"
            />
            Remember me
          </label>
          <Link
            href="/forgot-password"
            className="text-sm font-semibold text-primary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Forgot password?
          </Link>
        </div>

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}
