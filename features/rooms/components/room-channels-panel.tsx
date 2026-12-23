"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Hash, Info } from "lucide-react";
import { formatUnread } from "@/features/channels/icons";
import { getRoomUnread } from "../data";
import type { Room } from "../roomType";
import { RoomAvatar } from "./room-avatar";

export function RoomChannelsPanel({
  room,
  roomId,
}: {
  room: Room;
  roomId: string;
}) {
  const pathname = usePathname();

  const unread = getRoomUnread(room);
  const router = useRouter();
  return (
    <aside
      aria-label={`${room.name} channels`}
      className="hidden min-h-0 w-72 shrink-0 flex-col border-r border-border/80 bg-surface md:flex"
    >
      <header className="shrink-0 border-b border-border px-4 py-4">
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push(`/rooms/${roomId}`)}
            className="shrink-0 cursor-pointer"
          >
            <RoomAvatar
              room={room}
              size={40}
              className="rounded-xl"
              iconClassName="h-5 w-5"
            />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-foreground">
              {room.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {room.channels.length} channels · {room.memberCount} members
            </p>
          </div>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3">
        <div className="flex items-center justify-between px-2 pb-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle-foreground">
            Channels
          </p>
          <span className="text-[11px] font-medium text-subtle-foreground">
            {unread > 0 ? `${unread} unread` : "All caught up"}
          </span>
        </div>

        <ul className="space-y-0.5">
          {room.channels.map((channel) => {
            const hasUnread = channel.unread > 0;
            const channelHref = `/rooms/${room.id}/channels/${channel.id}`;
            const isActive =
              pathname === channelHref ||
              pathname.startsWith(`${channelHref}/`);

            return (
              <li key={channel.id}>
                <Link
                  href={`/rooms/${room.id}/channels/${channel.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? "bg-primary-surface text-primary-strong"
                      : "text-muted-foreground hover:bg-surface-muted"
                  }`}
                >
                  <Hash
                    className={`h-4 w-4 shrink-0 ${
                      hasUnread ? "text-foreground" : "text-subtle-foreground"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`truncate ${
                      hasUnread ? "font-bold text-foreground" : "font-medium"
                    }`}
                  >
                    {channel.name}
                  </span>
                  {hasUnread && (
                    <span
                      aria-label={`${channel.unread} unread messages`}
                      className="ml-auto inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold leading-none text-primary-foreground shadow-sm shadow-primary/25"
                    >
                      {formatUnread(channel.unread)}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="px-2 pt-1.5 text-[11px] leading-5 text-subtle-foreground">
        Pick a channel to open its brainstorming chat.
      </p>
    </aside>
  );
}
