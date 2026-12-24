import { z } from "zod";

export const roomAvatarSchema = z.object({
  seed: z.string(),
});

export const createRoomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Room name must be at least 3 characters.")
    .max(40, "Keep the room name under 40 characters."),
  description: z
    .string()
    .trim()
    .min(10, "Describe the room in at least 10 characters.")
    .max(160, "Keep the description under 160 characters."),
  avatar: roomAvatarSchema,
});

export type CreateRoomValues = z.infer<typeof createRoomSchema>;

export const addMemberSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a name.")
    .max(80, "Keep the name under 80 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter an email address.")
    .pipe(z.email("Enter a valid email address.")),
});

export type AddMemberValues = z.infer<typeof addMemberSchema>;

export const createChannelSchema = z.object({
  name: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Channel name must be at least 2 characters.")
    .max(24, "Keep the channel name under 24 characters.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and single dashes only.",
    ),
  description: z
    .string()
    .trim()
    .max(120, "Keep the description under 120 characters."),
});

export type CreateChannelValues = z.infer<typeof createChannelSchema>;
