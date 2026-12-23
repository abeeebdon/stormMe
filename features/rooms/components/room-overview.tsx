import Link from "next/link";
import { ArrowLeft, Hash, Info } from "lucide-react";
import type { Viewer } from "@/features/auth/role";
import type { Room } from "../roomType";
import { CreateChannelForm } from "./create-channel-form";
import { RoomAvatar } from "./room-avatar";
import { RoomChannelCard } from "./room-channel-card";
import { useRouter } from "next/navigation";

type RoomOverviewProps = {
  room: Room;
  viewer: Viewer;
};

export function RoomOverview({ room, viewer }: RoomOverviewProps) {
  const isRoomAdmin = room.adminEmails.includes(
    viewer.email.trim().toLowerCase(),
  );

  const router = useRouter();
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-surface-muted/70">
      <header className="shrink-0 border-b border-border/70 bg-surface px-4 py-4 sm:px-6 md:border-border/70 md:bg-transparent md:dark:bg-transparent">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-3">
          <Link
            href="/rooms"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-surface text-muted-foreground shadow-sm transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => router.push(`/rooms/${room.id}/details`)}
            className="shrink-0 cursor-pointer"
          >
            <RoomAvatar
              room={room}
              size={44}
              className="rounded-2xl"
              iconClassName="h-5 w-5"
            />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold tracking-tight text-foreground md:text-xl">
              {room.name}
            </h1>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {room.description}
            </p>
          </div>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Hash className="h-4 w-4 text-primary" aria-hidden="true" />
              Channels in this room
            </h2>
            <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
              {room.channels.length}
            </span>
          </div>

          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Each channel is its own brainstorming chat. Pick one to catch up or
            add a new idea.
          </p>

          <ul className="mt-4 space-y-3">
            {room.channels.map((channel) => (
              <li key={channel.id}>
                <RoomChannelCard roomId={room.id} channel={channel} />
              </li>
            ))}
          </ul>

          {isRoomAdmin && (
            <div className="mt-4">
              <CreateChannelForm roomId={room.id} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border/80 bg-surface px-4 py-3 shadow-sm">
            <p className="text-xs text-muted-foreground">
              {room.members.length} members · {room.adminEmails.length} room
              admins · {room.channels.length} channels
            </p>
            <Link
              href={`/rooms/${room.id}/details`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View room details
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
