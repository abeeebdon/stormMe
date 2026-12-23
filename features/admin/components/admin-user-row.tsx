"use client";

import { Button } from "@/components/ui/button";
import { roleLabels, type Role } from "@/features/auth/role";
import { UserAvatar } from "@/features/channels/components/user-avatar";
import { getUserById } from "@/features/channels/data";
import { useState } from "react";
import { useAssignUserRoleMutation } from "../hooks";

const roleOptions: Role[] = ["member", "superadmin"];

type AdminUserRowProps = {
  email: string;
  role: Role;
  roomCount: number;
  roomAdminCount: number;
  isSelf: boolean;
};

export function AdminUserRow({
  email,
  role,
  roomCount,
  roomAdminCount,
  isSelf,
}: AdminUserRowProps) {
  const assignRole = useAssignUserRoleMutation();
  const [error, setError] = useState<string | null>(null);
  const [pendingRole, setPendingRole] = useState<Role | null>(null);
  const user = getUserById(email);

  const handleAssign = async (nextRole: Role) => {
    setError(null);
    setPendingRole(nextRole);

    try {
      const result = await assignRole.mutateAsync({ email, role: nextRole });

      if (result.error) {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPendingRole(null);
    }
  };

  return (
    <li className="rounded-2xl border border-border/80 bg-surface p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <UserAvatar userId={email} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
            <span className="truncate">{user.name}</span>
            {isSelf && (
              <span className="rounded-full bg-primary-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-primary-strong">
                You
              </span>
            )}
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] ${
                role === "superadmin"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground"
              }`}
            >
              {roleLabels[role]}
            </span>
          </p>
          <p className="truncate text-xs text-subtle-foreground">
            {email}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {roomCount} {roomCount === 1 ? "room" : "rooms"} · room admin in{" "}
            {roomAdminCount}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-subtle-foreground">
          Set role
        </span>
        {roleOptions.map((option) => {
          const isCurrent = option === role;
          const isSelfLocked = isSelf && option !== "superadmin";

          return (
            <Button
              key={option}
              type="button"
              size="xs"
              variant={isCurrent ? "default" : "outline"}
              disabled={isCurrent || isSelfLocked || pendingRole !== null}
              onClick={() => handleAssign(option)}
              title={
                isSelfLocked
                  ? "You cannot remove your own super admin role."
                  : undefined
              }
              className="rounded-lg"
            >
              {pendingRole === option ? "Saving..." : roleLabels[option]}
            </Button>
          );
        })}
      </div>

      {error && (
        <p
          role="alert"
          className="mt-2 text-xs text-destructive"
        >
          {error}
        </p>
      )}
    </li>
  );
}
