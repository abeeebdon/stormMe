"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormMessage } from "@/features/auth/components/form-message";
import {
  createRoomSchema,
  type CreateRoomValues,
} from "@/features/rooms/validation";
import { AvatarPicker } from "@/lib/AvatarPicker";
import { DEFAULT_AVATAR } from "@/lib/avatar";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useCreateRoomMutation } from "../hooks";

export function CreateRoomForm() {
  const router = useRouter();
  const createRoom = useCreateRoomMutation();
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateRoomValues>({
    resolver: zodResolver(createRoomSchema),
    defaultValues: { name: "", description: "", avatar: DEFAULT_AVATAR },
  });

  const onSubmit = async (values: CreateRoomValues) => {
    setFormError(null);
    setIsSubmitting(true);

    try {
      const postData = {
        name: values.name,
        description: values.description,
        avatar: { seed: values.avatar.seed },
      };
      const result = await createRoom.mutateAsync(postData);
      console.log(result);
      if (result.error) {
        setFormError(result.error);
        setIsSubmitting(false);
        return;
      }

      if (result) {
        router.push(`/rooms/${result?.room?.id}`);
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {formError && (
        <div className="mt-4">
          <FormMessage>{formError}</FormMessage>
        </div>
      )}

      <FieldGroup className="mt-4 ">
        <Field data-invalid={errors.name ? true : undefined}>
          <FieldLabel htmlFor="room-name" className="text-foreground">
            Room name
          </FieldLabel>
          <Input
            id="room-name"
            placeholder="Clinical Cases"
            aria-invalid={errors.name ? true : undefined}
            className="h-10 rounded-xl bg-surface"
            {...register("name")}
          />
          {errors.name && (
            <FieldError className="text-xs">{errors.name.message}</FieldError>
          )}
        </Field>

        <Field data-invalid={errors.description ? true : undefined}>
          <FieldLabel htmlFor="room-description" className="text-foreground">
            Description
          </FieldLabel>
          <Input
            id="room-description"
            placeholder="What will this room brainstorm?"
            aria-invalid={errors.description ? true : undefined}
            className="h-10 rounded-xl bg-surface"
            {...register("description")}
          />
          {errors.description ? (
            <FieldError className="text-xs">
              {errors.description.message}
            </FieldError>
          ) : (
            <FieldDescription className="text-xs text-subtle-foreground">
              A new #questions channel is created with the room.
            </FieldDescription>
          )}
        </Field>
      </FieldGroup>

      <div className="mt-4">
        <p className="text-sm font-bold text-foreground">Room avatar</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Pick a look for your room.
        </p>
        <div className="mt-3">
          <Controller
            control={control}
            name="avatar"
            render={({ field }) => (
              <AvatarPicker value={field.value} onChange={field.onChange} />
            )}
          />
        </div>
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-10 h-10 w-full rounded-xl text-sm font-semibold sm:w-auto sm:px-5 "
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? "Creating..." : "Create room"}
        </Button>
      </div>
    </form>
  );
}
