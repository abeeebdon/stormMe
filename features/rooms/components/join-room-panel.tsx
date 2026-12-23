"use client";

import { Button } from "@/components/ui/button";
import { FormMessage } from "@/features/auth/components/form-message";
import { useJoinRoomByInviteMutation } from "@/features/rooms/hooks";
import type { Room } from "@/features/rooms/roomType";
import { UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RoomAvatar } from "./room-avatar";

type JoinRoomPanelProps = {
  room: Room;
  inviteCode: string;
};

export function JoinRoomPanel({ room, inviteCode }: JoinRoomPanelProps) {
  const router = useRouter();
  const joinByInvite = useJoinRoomByInviteMutation();
  const [error, setError] = useState<string | null>(null);
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = async () => {
    setError(null);
    setIsJoining(true);

    try {
      const result = await joinByInvite.mutateAsync({
        roomId: room.id,
        inviteCode,
      });

      if (result.error) {
        setError(result.error);
        setIsJoining(false);
        return;
      }

      router.push(`/rooms/${room.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setIsJoining(false);
    }
  };

  return (
    <div className="flex h-full items-center justify-center overflow-y-auto bg-surface-muted/70 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-border/80 bg-surface p-6 text-center shadow-sm">
        <div className="flex justify-center">
          <RoomAvatar
            room={room}
            size={56}
            className="rounded-2xl"
            iconClassName="h-6 w-6"
          />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          You have been invited
        </p>
        <h1 className="mt-1 text-xl font-bold tracking-tight text-foreground">
          Join {room.name}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {room.description}
        </p>

        {error && (
          <div className="mt-4 text-left">
            <FormMessage>{error}</FormMessage>
          </div>
        )}

        <Button
          type="button"
          onClick={handleJoin}
          disabled={isJoining}
          className="mt-5 h-11 w-full rounded-xl text-sm font-semibold"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          {isJoining ? "Joining..." : `Join ${room.name}`}
        </Button>
      </div>
    </div>
  );
}
