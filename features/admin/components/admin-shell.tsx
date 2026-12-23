"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { roleLabels } from "@/features/auth/role";
import { getUserById } from "@/features/channels/data";
import { SignOutButton } from "@/features/layout/sign-out-button";
import { AdminNav } from "./admin-nav";
import { useAppSelector } from "@/store/hooks";
import { redirect } from "next/navigation";

type AdminShellProps = {
  // initialViewer: Viewer;
  children: ReactNode;
};

export function AdminShell({ children }: AdminShellProps) {
  const viewer = useAppSelector((state) => state.auth.viewer);
  if (viewer.role !== "superadmin") {
    redirect("/rooms");
  }
  const viewerUser = getUserById(viewer.email);
  const isSuperAdmin = viewer.role === "superadmin";

  return (
    <div className="flex min-h-dvh flex-col bg-surface-muted/70">
      <header className="border-b border-night-foreground/15 bg-night text-night-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-linear-to-br from-swatch-violet to-swatch-azure">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            stormMe
            <span className="font-normal text-subtle-foreground">
              Super admin
            </span>
          </Link>

          <AdminNav />

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <Link
              href="/rooms"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-night-foreground/15 px-3 text-xs font-semibold text-subtle-foreground transition-colors hover:bg-night-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to app
            </Link>

            <span className="inline-flex items-center gap-2 rounded-full border border-night-foreground/15 bg-night-surface/60 px-3 py-1.5 text-xs font-semibold text-night-muted">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br ${viewerUser.accent} text-[9px] font-bold text-swatch-foreground`}
                aria-hidden="true"
              >
                {viewerUser.initials}
              </span>
              <span className="hidden sm:inline">{viewer.email}</span>
              <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-swatch-lavender">
                {roleLabels[viewer.role]}
              </span>
            </span>

            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
        {isSuperAdmin ? (
          children
        ) : (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-border/80 bg-surface p-6 text-center shadow-sm">
            <h1 className="text-lg font-bold tracking-tight text-foreground">
              Super admins only
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              This area is only available to super admin accounts. Ask a super
              admin to add you from the Users &amp; roles page.
            </p>
            <Link
              href="/rooms"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Back to stormMe
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
