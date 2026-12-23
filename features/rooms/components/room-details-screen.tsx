"use client";

import { useViewer, useWorkspaceQuery } from "@/features/rooms/hooks";
import { canOpenRoom, getRoomFor } from "@/features/rooms/room-access";
import { RoomDetails } from "./room-details";
import { RoomMissing } from "./room-missing";
import { ScreenLoading } from "./screen-loading";

export function RoomDetailsScreen({ roomId }: { roomId: string }) {
  const viewer = useViewer();
  const workspaceQuery = useWorkspaceQuery();
  const workspace = workspaceQuery.data;
  const room = viewer && workspace ? getRoomFor(workspace, roomId) : undefined;

  if (!viewer || !workspace) {
    return <ScreenLoading label="Loading room details…" />;
  }

  if (!room || !canOpenRoom(room, viewer)) {
    return <RoomMissing />;
  }

  return <RoomDetails room={room} viewer={viewer} />;
}
