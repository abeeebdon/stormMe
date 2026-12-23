"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FormMessage } from "@/features/auth/components/form-message";
import {
  addSuperAdminSchema,
  type AddSuperAdminValues,
} from "@/features/admin/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAddSuperAdminMutation } from "../hooks";

export function AddSuperAdminForm() {
  const addSuperAdmin = useAddSuperAdminMutation();
  const [message, setMessage] = useState<{
    tone: "error" | "success";
    text: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddSuperAdminValues>({
    resolver: zodResolver(addSuperAdminSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: AddSuperAdminValues) => {
    setMessage(null);
    setIsSubmitting(true);

    try {
      const result = await addSuperAdmin.mutateAsync({
        email: values.email,
      });

      if (result.error) {
        setMessage({ tone: "error", text: result.error });
        return;
      }

      setMessage({
        tone: "success",
        text:
          result.success ??
          `${values.email.trim().toLowerCase()} is now a super admin.`,
      });
      reset();
    } catch {
      setMessage({
        tone: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-primary/25 bg-surface p-5 shadow-sm"
    >
      <div>
        <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
          Add a super admin
        </h2>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Nobody can sign up as a super admin — accounts are only added here by
          email. The person gets full super admin access the next time they sign
          in.
        </p>
      </div>

      <Field className="mt-4" data-invalid={errors.email ? true : undefined}>
        <FieldLabel htmlFor="super-admin-email" className="text-foreground">
          Email address
        </FieldLabel>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            id="super-admin-email"
            type="email"
            placeholder="new.superadmin@stormme.app"
            autoComplete="off"
            aria-invalid={errors.email ? true : undefined}
            className="h-10 rounded-xl bg-surface"
            {...register("email")}
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-10 shrink-0 rounded-xl text-sm font-semibold sm:px-5"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? "Adding..." : "Add super admin"}
          </Button>
        </div>
        {errors.email && (
          <FieldError className="text-xs">{errors.email.message}</FieldError>
        )}
      </Field>

      {message && (
        <div className="mt-3">
          <FormMessage tone={message.tone}>{message.text}</FormMessage>
        </div>
      )}
    </form>
  );
}
