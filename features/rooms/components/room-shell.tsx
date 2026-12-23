"use client";

import type { ReactNode } from "react";
import { useViewer, useWorkspaceQuery } from "@/features/rooms/hooks";
import { canOpenRoom, getRoomFor } from "@/features/rooms/room-access";
import { RoomChannelsPanel } from "./room-channels-panel";
import { RoomMissing } from "./room-missing";
import { ScreenLoading } from "./screen-loading";
import { useAppSelector } from "@/store/hooks";
import { useGetRoom } from "../hooks/useGetRooms";

type RoomShellProps = {
  roomId: string;
  children: ReactNode;
};

export function RoomShell({ roomId, children }: RoomShellProps) {
  const workspaceQuery = useWorkspaceQuery();
  const workspace = workspaceQuery.data;
  console.log(roomId);
  const viewer = useAppSelector((state) => state.auth.viewer);
  const { data: room, isPending } = useGetRoom(roomId);
  console.log(room);
  if (!viewer || !workspace || isPending) {
    return <ScreenLoading label="Loading room…" />;
  }

  if (!room || !canOpenRoom(room, viewer)) {
    return <RoomMissing />;
  }

  return (
    <div className="flex h-full min-h-0">
      <RoomChannelsPanel room={room} roomId={roomId} />
      <div className="flex min-h-0 min-w-0 flex-1">{children}</div>
    </div>
  );
}
