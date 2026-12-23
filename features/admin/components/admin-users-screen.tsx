"use client";

import { ScreenLoading } from "@/features/rooms/components/screen-loading";
import { useViewer } from "@/features/rooms/hooks";
import { useAdminAccountsQuery } from "../hooks";
import { AddSuperAdminForm } from "./add-super-admin-form";
import { AdminUserRow } from "./admin-user-row";

export function AdminUsersScreen() {
  const viewer = useViewer();
  const accountsQuery = useAdminAccountsQuery();

  if (!viewer || !accountsQuery.data) {
    return <ScreenLoading label="Loading accounts…" />;
  }

  const accounts = accountsQuery.data.accounts;
  const viewerEmail = viewer.email.trim().toLowerCase();

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Super admin
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          Users &amp; roles
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
          Every account in stormMe. Super admins are never created from signup —
          they are only added here.
        </p>
      </header>

      <AddSuperAdminForm />

      <section aria-labelledby="accounts-heading">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="accounts-heading"
            className="text-sm font-bold text-foreground"
          >
            Accounts
          </h2>
          <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
            {accounts.length}
          </span>
        </div>

        <ul className="mt-3 space-y-2">
          {accounts.map((account) => (
            <AdminUserRow
              key={account.email}
              email={account.email}
              role={account.role}
              roomCount={account.roomCount}
              roomAdminCount={account.roomAdminCount}
              isSelf={account.email === viewerEmail}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}
