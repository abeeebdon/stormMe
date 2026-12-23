export type Role = "superadmin" | "member";

export type Viewer = {
  email: string;
  role: Role;
  name: string;
};

export const roleLabels: Record<Role, string> = {
  superadmin: "Super admin",
  member: "Member",
};

/** Demo accounts used to seed room membership. */
export const DEMO_ADMIN_EMAIL = "admin@stormme.app";
export const DEMO_MEMBER_EMAIL = "member@stormme.app";
export const DEMO_SUPER_ADMIN_EMAIL = "superadmin@stormme.app";

export function isSuperAdmin(role: Role) {
  return role === "superadmin";
}

/**
 * Everyone is structurally a member. "Admin" is a functional title inside a
 * room (you become its room admin when you create it, or when another room
 * admin promotes you). The only other structural role is super admin, which
 * can never be signed up for — it is only added from /admin/users (plus the
 * seeded demo account below).
 */
export function resolveRole(email: string): Role {
  return email.trim().toLowerCase() === DEMO_SUPER_ADMIN_EMAIL
    ? "superadmin"
    : "member";
}
