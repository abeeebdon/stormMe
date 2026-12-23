import type { Metadata } from "next";
import { AdminRoomsScreen } from "@/features/admin/components/admin-rooms-screen";

export const metadata: Metadata = {
  title: "Manage rooms | stormMe",
  description: "Browse and delete any room across stormMe.",
};

export default function AdminRoomsPage() {
  return <AdminRoomsScreen />;
}
