"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CreateRoomDialog } from "./create-room-dialog";
import { RoomCard } from "./room-card";
import { RoomCardSkeleton } from "./room-card-skeleton";
import { getRoomUnread } from "../data";
import { useState } from "react";
import { useGetAllRooms } from "../hooks/useGetRooms";

export function MyRooms() {
  const { data: myRooms, isPending } = useGetAllRooms();
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const totalUnread =
    myRooms?.reduce((total, room) => total + getRoomUnread(room), 0) || 0;
  const onShowCreateRoom = () => {
    setShowCreateRoom(true);
  };
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
        <span
          className={`h-2 w-2 rounded-full ${
            totalUnread > 0 ? "bg-primary" : "bg-success"
          }`}
        />
        {myRooms?.length} rooms ·{" "}
        {totalUnread > 0 ? `${totalUnread} unread` : "All caught up"}
      </span>
      <CreateRoomDialog open={showCreateRoom} onOpenChange={onShowCreateRoom} />

      <section aria-labelledby="your-rooms-heading">
        <div className="my-6 flex items-center justify-between gap-2">
          <h2
            id="your-rooms-heading"
            className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground"
          >
            Your rooms
          </h2>
          <Button
            type="button"
            className="rounded-xl text-sm font-semibold sm:w-auto sm:px-5"
            onClick={() => onShowCreateRoom()}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:block">Create room</span>
          </Button>
        </div>

        {isPending ? (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <li key={index}>
                <RoomCardSkeleton />
              </li>
            ))}
          </ul>
        ) : myRooms && myRooms.length > 0 ? (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {myRooms.map((room) => (
              <li key={room.id}>
                <RoomCard room={room} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl border border-dashed border-border-strong px-4 py-6 text-center text-sm text-muted-foreground">
            You are not in any rooms yet. Search below to join one, or ask an
            admin for an invite link.
          </p>
        )}
      </section>
    </div>
  );
}
