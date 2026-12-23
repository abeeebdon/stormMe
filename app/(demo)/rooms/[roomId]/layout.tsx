import type { ReactNode } from "react";
import { RoomShell } from "@/features/rooms/components/room-shell";

type RoomLayoutProps = {
  children: ReactNode;
  params: Promise<{ roomId: string }>;
};

export default async function RoomLayout({
  children,
  params,
}: RoomLayoutProps) {
  const { roomId } = await params;

  return <RoomShell roomId={roomId}>{children}</RoomShell>;
}
