"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { RoomMissing } from "@/features/rooms/components/room-missing";
import { ScreenLoading } from "@/features/rooms/components/screen-loading";
import { useWorkspaceQuery } from "@/features/rooms/hooks";
import { findStoredRoomByChannelId } from "@/features/rooms/room-access";

export function LegacyChannelRedirect({ channelId }: { channelId: string }) {
  const router = useRouter();
  const workspaceQuery = useWorkspaceQuery();
  const workspace = workspaceQuery.data;
  const room = workspace
    ? findStoredRoomByChannelId(workspace, channelId)
    : undefined;

  useEffect(() => {
    if (room) {
      router.replace(`/rooms/${room.id}/channels/${channelId}`);
    }
  }, [channelId, room, router]);

  if (!workspace) {
    return <ScreenLoading label="Redirecting…" />;
  }

  if (!room) {
    return (
      <RoomMissing
        title="Channel not found"
        description="This channel does not exist anymore."
      />
    );
  }

  return <ScreenLoading label="Redirecting…" />;
}
