"use client";

import type { ReactNode } from "react";
import { getRoomUnread } from "@/features/rooms/data";
import { useWorkspaceQuery } from "@/features/rooms/hooks";
import { getUserRooms } from "@/features/rooms/room-access";
import { ChannelLayout } from "./ChannelLayout";

type DemoShellProps = {
  children: ReactNode;
};

export function DemoShell({ children }: DemoShellProps) {
  const workspaceQuery = useWorkspaceQuery();
  const workspace = workspaceQuery.data;
  const myRooms = workspace ? getUserRooms(workspace) : [];
  const channelCount = myRooms.reduce(
    (total, room) => total + room.channels.length,
    0,
  );
  const unread = myRooms.reduce(
    (total, room) => total + getRoomUnread(room),
    0,
  );

  return (
    <ChannelLayout
      roomCount={myRooms.length}
      channelCount={channelCount}
      unread={unread}
    >
      {children}
    </ChannelLayout>
  );
}
