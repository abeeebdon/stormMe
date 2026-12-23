"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ScreenLoading } from "@/features/rooms/components/screen-loading";
import { useViewer } from "@/features/rooms/hooks";
import { RoomAvatar } from "@/features/rooms/components/room-avatar";
import { useAdminRoomsQuery } from "../hooks";
import { DeleteRoomButton } from "./delete-room-button";

export function AdminRoomsScreen() {
  const viewer = useViewer();
  const roomsQuery = useAdminRoomsQuery();

  if (!viewer || !roomsQuery.data) {
    return <ScreenLoading label="Loading rooms…" />;
  }

  const rooms = roomsQuery.data.rooms;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Super admin
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          Rooms
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
          Every room in stormMe. Super admins can open any room; deleting a room
          removes its channels, questions and answers.
        </p>
      </header>

      {rooms.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border-strong px-4 py-8 text-center text-sm text-muted-foreground">
          There are no rooms yet. Create one from the app&apos;s Rooms page.
        </p>
      ) : (
        <ul className="space-y-3">
          {rooms.map(({ room, channelCount, questionCount, answerCount }) => {
            return (
              <li
                key={room.id}
                className="rounded-3xl border border-border/80 bg-surface p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-wrap items-start gap-3">
                  <RoomAvatar
                    room={room}
                    size={44}
                    className="rounded-2xl"
                    iconClassName="h-5 w-5"
                  />

                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-sm font-bold text-foreground">
                      {room.name}
                    </h2>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      {room.description}
                    </p>
                    <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground">
                      <span>{room.members.length} members</span>
                      <span>{room.adminEmails.length} room admins</span>
                      <span>{channelCount} channels</span>
                      <span>{questionCount} questions</span>
                      <span>{answerCount} answers</span>
                    </p>
                    <p className="mt-1 truncate text-[11px] text-subtle-foreground">
                      Admins: {room.adminEmails.join(", ")} · invite code{" "}
                      {room.inviteCode}
                    </p>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
                    <Link
                      href={`/rooms/${room.id}`}
                      className={buttonVariants({
                        variant: "outline",
                        size: "xs",
                        className: "rounded-lg",
                      })}
                    >
                      Open room
                    </Link>
                    <DeleteRoomButton roomId={room.id} roomName={room.name} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
