import Link from "next/link";
import { Hash, Users } from "lucide-react";
import { formatUnread } from "@/features/channels/icons";
import { useAppSelector } from "@/store/hooks";
import { getRoomUnread } from "../data";
import type { Room } from "../roomType";
import { RoomAvatar } from "./room-avatar";

export function RoomCard({ room }: { room: Room }) {
  const viewer = useAppSelector((state) => state.auth.viewer);
  const viewerEmail = viewer?.email?.trim().toLowerCase();
  const isOwnRoom = Boolean(viewerEmail) && room.adminEmails[0] === viewerEmail;
  const unread = getRoomUnread(room);
  console.log(room);
  return (
    <Link
      href={`/rooms/${room.id}`}
      className={`group flex h-full flex-col rounded-3xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-night/5 focus-visible:outline-2 focus-visible:outline-offset-2 border-border/80  focus-visible:outline-primary hover:border-primary/40 ${
        isOwnRoom
          ? " bg-linear-to-br from-white to-success-surface/70 "
          : "bg-surface "
      }`}
    >
      <div className="flex items-start gap-4">
        <RoomAvatar
          room={room}
          size={48}
          className="rounded-2xl"
          iconClassName="h-5 w-5"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="truncate text-base font-bold text-foreground">
              {room.name}
            </h2>
            {unread > 0 && (
              <span
                aria-label={`${unread} unread messages`}
                className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold leading-none text-primary-foreground shadow-sm shadow-primary/25"
              >
                {formatUnread(unread)}
              </span>
            )}
          </div>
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

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3 text-[11px] font-medium text-subtle-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          {room.memberCount} members
        </span>
        <span>{room.lastActive}</span>
      </div>
    </Link>
  );
}
