import { RoomsScreen } from "@/features/rooms/components/rooms-screen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooms | stormMe",
  description:
    "Jump back into your rooms, or search for a room and join if you are new.",
};

export default function RoomsPage() {
  return <RoomsScreen />;
}
