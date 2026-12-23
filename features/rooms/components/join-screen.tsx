"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useInviteQuery, useViewer } from "@/features/rooms/hooks";
import { JoinRoomPanel } from "./join-room-panel";
import { RoomMissing } from "./room-missing";
import { ScreenLoading } from "./screen-loading";

type JoinScreenProps = {
  roomId: string;
  invite: string | null;
};

export function JoinScreen({ roomId, invite }: JoinScreenProps) {
  const router = useRouter();
  const viewer = useViewer();
  const inviteQuery = useInviteQuery(invite);
  const room = inviteQuery.data?.room;
  const redirectRoomId = room?.joined ? room.id : null;

  useEffect(() => {
    if (redirectRoomId) {
      router.replace(`/rooms/${redirectRoomId}`);
    }
  }, [redirectRoomId, router]);

  if (!viewer) {
    return <ScreenLoading label="Checking your invite…" />;
  }

  if (!invite) {
    return (
      <RoomMissing
        title="Invite link is not valid"
        description="This invite link no longer works. Ask a room admin for a fresh one."
      />
    );
  }

  if (inviteQuery.isPending) {
    return <ScreenLoading label="Checking your invite…" />;
  }

  if (!room) {
    return (
      <RoomMissing
        title="Invite link is not valid"
        description="This invite link no longer works. Ask a room admin for a fresh one."
      />
    );
  }

  if (room.id !== roomId) {
    return (
      <RoomMissing
        title="Room not found"
        description="This invite link points to a room that no longer exists."
      />
    );
  }

  if (redirectRoomId) {
    return <ScreenLoading label="Taking you to the room…" />;
  }

  return <JoinRoomPanel room={room} inviteCode={invite} />;
}
