"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FormMessage } from "@/features/auth/components/form-message";
import {
  addMemberSchema,
  type AddMemberValues,
} from "@/features/rooms/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAddRoomMemberMutation } from "../hooks";

export function AddMemberForm({ roomId }: { roomId: string }) {
  const addMember = useAddRoomMemberMutation();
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
  } = useForm<AddMemberValues>({
    resolver: zodResolver(addMemberSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: AddMemberValues) => {
    setMessage(null);
    setIsSubmitting(true);

    try {
      const result = await addMember.mutateAsync({
        roomId,
        email: values.email,
      });

      if (result.error) {
        setMessage({ tone: "error", text: result.error });
        return;
      }

      setMessage({ tone: "success", text: result.success ?? "Person added." });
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field data-invalid={errors.email ? true : undefined}>
        <FieldLabel
          htmlFor="member-email"
          className="text-foreground"
        >
          Add a person by email
        </FieldLabel>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            id="member-email"
            type="email"
            placeholder="new.member@stormme.app"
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
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? "Adding..." : "Add person"}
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
