"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Hash, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useJoinRoomMutation } from "../hooks";
import type { Room } from "../roomType";
import { RoomAvatar } from "./room-avatar";

export function DiscoverRoomCard({ room }: { room: Room }) {
  const router = useRouter();
  const joinRoom = useJoinRoomMutation();
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleJoin() {
    setError(null);
    setJoining(true);

    try {
      const result = await joinRoom.mutateAsync(String(room.id));

      if (result.error) {
        setError(result.error);
        setJoining(false);
        return;
      }

      router.push(`/rooms/${room.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setJoining(false);
    }
  }

  return (
    <div className="flex h-full flex-col rounded-3xl border border-dashed border-border-strong bg-night-foreground/70 p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-night/5">
      <div className="flex items-start gap-4">
        <RoomAvatar
          room={room}
          size={48}
          className="rounded-2xl"
          iconClassName="h-5 w-5"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-foreground">
            {room.name}
          </h3>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            {room.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {room.channels.map((channel) => (
          <span
            key={channel.id}
            className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
          >
            <Hash
              className="h-3 w-3 text-subtle-foreground"
              aria-hidden="true"
            />
            {channel.name}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-3 text-[11px] font-medium text-subtle-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            {room.memberCount} members
          </span>
          <span>{room.lastActive}</span>
        </div>
        <Button
          className="mt-3 w-full"
          onClick={handleJoin}
          disabled={joining}
          aria-label={`Join ${room.name}`}
        >
          {joining ? "Joining..." : "Join room"}
        </Button>
        {error && (
          <p role="alert" className="mt-2 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
