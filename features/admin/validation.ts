import { z } from "zod";

export const assignableRoles = ["member", "superadmin"] as const;

export const addSuperAdminSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter an email address.")
    .pipe(z.email("Enter a valid email address.")),
});

export type AddSuperAdminValues = z.infer<typeof addSuperAdminSchema>;

export const assignRoleSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter an email address.")
    .pipe(z.email("Enter a valid email address.")),
  role: z.enum(assignableRoles),
});

export type AssignRoleValues = z.infer<typeof assignRoleSchema>;
