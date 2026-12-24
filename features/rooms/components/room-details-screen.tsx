"use client";

import { useViewer, useWorkspaceQuery } from "@/features/rooms/hooks";
import { canOpenRoom, getRoomFor } from "@/features/rooms/room-access";
import { RoomDetails } from "./room-details";
import { RoomMissing } from "./room-missing";
import { ScreenLoading } from "./screen-loading";
import { useGetRoom } from "../hooks/useGetRooms";

export function RoomDetailsScreen({ roomId }: { roomId: string }) {
  const { data: room, isPending } = useGetRoom(roomId);
  if (isPending) {
    return <ScreenLoading label="Loading room details…" />;
  }

  if (!room) {
    return <RoomMissing />;
  }

  return <RoomDetails room={room} />;
}
