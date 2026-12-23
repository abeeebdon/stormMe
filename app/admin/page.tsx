import type { Metadata } from "next";
import { AdminDashboardScreen } from "@/features/admin/components/admin-dashboard-screen";

export const metadata: Metadata = {
  title: "Admin overview | stormMe",
  description: "Rooms, channels, questions, accounts and roles at a glance.",
};

export default function AdminPage() {
  return <AdminDashboardScreen />;
}
