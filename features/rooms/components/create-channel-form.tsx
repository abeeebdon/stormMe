"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FormMessage } from "@/features/auth/components/form-message";
import {
  createChannelSchema,
  type CreateChannelValues,
} from "@/features/rooms/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Hash, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useCreateChannelMutation } from "../hooks";

export function CreateChannelForm({ roomId }: { roomId: string }) {
  const createChannel = useCreateChannelMutation();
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
  } = useForm<CreateChannelValues>({
    resolver: zodResolver(createChannelSchema),
    defaultValues: { name: "", description: "" },
  });

  const onSubmit = async (values: CreateChannelValues) => {
    setMessage(null);
    setIsSubmitting(true);

    try {
      const result = await createChannel.mutateAsync({
        roomId,
        name: values.name,
        description: values.description,
      });

      if (result.error) {
        setMessage({ tone: "error", text: result.error });
        return;
      }

      setMessage({
        tone: "success",
        text: `#${values.name.trim().toLowerCase()} was added to this room.`,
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
      className="rounded-3xl border border-dashed border-primary/40 bg-night-foreground/70 p-4"
    >
      <div className="flex items-center gap-2">
        <Hash
          className="h-4 w-4 text-primary"
          aria-hidden="true"
        />
        <h3 className="text-sm font-bold text-foreground">
          Add a channel
        </h3>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        Room admins can create as many channels as the room needs.
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field data-invalid={errors.name ? true : undefined}>
          <FieldLabel
            htmlFor="channel-name"
            className="text-foreground"
          >
            Channel name
          </FieldLabel>
          <Input
            id="channel-name"
            placeholder="exam-prep"
            autoComplete="off"
            aria-invalid={errors.name ? true : undefined}
            className="h-10 rounded-xl bg-surface"
            {...register("name")}
          />
          {errors.name && (
            <FieldError className="text-xs">{errors.name.message}</FieldError>
          )}
        </Field>

        <Field data-invalid={errors.description ? true : undefined}>
          <FieldLabel
            htmlFor="channel-description"
            className="text-foreground"
          >
            Description{" "}
            <span className="font-normal text-subtle-foreground">(optional)</span>
          </FieldLabel>
          <Input
            id="channel-description"
            placeholder="What will this channel brainstorm?"
            autoComplete="off"
            aria-invalid={errors.description ? true : undefined}
            className="h-10 rounded-xl bg-surface"
            {...register("description")}
          />
          {errors.description && (
            <FieldError className="text-xs">
              {errors.description.message}
            </FieldError>
          )}
        </Field>
      </div>

      {message && (
        <div className="mt-3">
          <FormMessage tone={message.tone}>{message.text}</FormMessage>
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-3 h-10 rounded-xl text-sm font-semibold sm:px-5"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {isSubmitting ? "Creating..." : "Create channel"}
      </Button>
    </form>
  );
}
