import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { useAppSelector } from "@/store/hooks";

export const metadata: Metadata = {
  title: "Super admin | stormMe",
  description: "Manage rooms, accounts and roles across stormMe.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
