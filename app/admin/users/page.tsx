import type { Metadata } from "next";
import { AdminUsersScreen } from "@/features/admin/components/admin-users-screen";

export const metadata: Metadata = {
  title: "Users & roles | stormMe",
  description: "Manage accounts and add super admins.",
};

export default function AdminUsersPage() {
  return <AdminUsersScreen />;
}
