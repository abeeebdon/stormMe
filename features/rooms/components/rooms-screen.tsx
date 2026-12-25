"use client";

import Link from "next/link";
import { Clock3, Plus } from "lucide-react";
import { useState } from "react";
import { roleLabels } from "@/features/auth/role";
import { getUserById } from "@/features/channels/data";
import { getRoomUnread } from "@/features/rooms/data";
import { useWorkspaceQuery } from "@/features/rooms/hooks";
import {
  getDiscoverableRooms,
  getUserRooms,
} from "@/features/rooms/room-access";
import { useAppSelector } from "@/store/hooks";
import { CreateRoomDialog } from "./create-room-dialog";
import { RoomCard } from "./room-card";
import { RoomSearch } from "./room-search";
import { Button } from "@/components/ui/button";

export function RoomsScreen() {
  const viewer = useAppSelector((state) => state.auth.viewer);

  const { data: workspace } = useWorkspaceQuery();
  const lastRoomId = useAppSelector((state) => state.ui.lastRoomId);
  const lastChannelId = useAppSelector((state) => state.ui.lastChannelId);
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  if (!viewer) {
    return <div></div>;
  }
  if (!workspace) {
    return <div></div>;
  }
  // if (!workspace) {
  //   return <ScreenLoading label="Loading your rooms…" />;
  // }

  const viewerUser = getUserById(viewer.email);
  const myRooms = getUserRooms(workspace);
  const discoverableRooms = getDiscoverableRooms(workspace);
  const totalUnread = myRooms.reduce(
    (total, room) => total + getRoomUnread(room),
    0,
  );
  const lastRoom = myRooms.find((room) => room.id === lastRoomId);
  const lastChannel = lastRoom?.channels.find(
    (channel) => channel.id === lastChannelId,
  );
  const resumeHref = lastRoom
    ? lastChannel
      ? `/rooms/${lastRoom.id}/channels/${lastChannel.id}`
      : `/rooms/${lastRoom.id}`
    : null;

  return (
    <div className="h-full overflow-y-auto bg-surface-muted/70">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:py-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Your space
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
              Rooms
            </h1>
            <p className="mt-1.5 max-w-lg text-sm leading-6 text-muted-foreground">
              Everyone is a member — create a room and you become its room
              admin, so you can invite people, add channels and post questions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br ${viewerUser.accent} text-[9px] font-bold text-swatch-foreground`}
                aria-hidden="true"
              >
                {viewerUser.initials}
              </span>
              {viewer.email}
              <span className="rounded-full bg-primary-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-primary-strong">
                {roleLabels[viewer.role]}
              </span>
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
              <span
                className={`h-2 w-2 rounded-full ${
                  totalUnread > 0 ? "bg-primary" : "bg-success"
                }`}
              />
              {myRooms.length} rooms ·{" "}
              {totalUnread > 0 ? `${totalUnread} unread` : "All caught up"}
            </span>
          </div>
        </header>

        <div className="mt-6 space-y-8">
          {lastRoom && resumeHref && (
            <Link
              href={resumeHref}
              className="inline-flex items-center gap-2 rounded-2xl border border-primary/25 bg-surface px-4 py-2.5 text-sm font-semibold text-primary-strong shadow-sm transition-colors hover:border-primary/40 hover:bg-primary-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Clock3 className="h-4 w-4" aria-hidden="true" />
              Continue in {lastRoom.name}
              {lastChannel ? ` · #${lastChannel.name}` : ""}
            </Link>
          )}

          <CreateRoomDialog
            open={showCreateRoom}
            onOpenChange={setShowCreateRoom}
          />

          <section aria-labelledby="your-rooms-heading">
            <div className="flex items-center justify-between gap-2 my-6">
              <h2
                id="your-rooms-heading"
                className=" font-bold uppercase tracking-[0.14em] text-muted-foreground"
              >
                Your rooms
              </h2>
              <Button
                type="button"
                className="  rounded-xl text-sm font-semibold sm:w-auto sm:px-5"
                onClick={() => setShowCreateRoom(true)}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span className="hidden md:block">Create room</span>
              </Button>
            </div>
            {myRooms.length > 0 ? (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {myRooms.map((room) => (
                  <li key={room.id}>
                    <RoomCard room={room} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 rounded-2xl border border-dashed border-border-strong px-4 py-6 text-center text-sm text-muted-foreground">
                You are not in any rooms yet. Search below to join one, or ask
                an admin for an invite link.
              </p>
            )}
          </section>

          <RoomSearch rooms={[...myRooms, ...discoverableRooms]} />
        </div>
      </div>
    </div>
  );
}
