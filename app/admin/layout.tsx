import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { requireViewer } from "@/features/auth/session-server";

export const metadata: Metadata = {
  title: "Super admin | stormMe",
  description: "Manage rooms, accounts and roles across stormMe.",
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const viewer = await requireViewer();

  if (viewer.role !== "superadmin") {
    redirect("/rooms");
  }

  return <AdminShell initialViewer={viewer}>{children}</AdminShell>;
}
