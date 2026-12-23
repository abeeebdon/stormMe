import Link from "next/link";
import { MessageSquare } from "lucide-react";
import type { Channel } from "@/features/channels/channelType";
import { getChannelPreview, getChannelTime } from "@/features/channels/data";
import { channelIcons, formatUnread } from "@/features/channels/icons";

type RoomChannelCardProps = {
  roomId: string;
  channel: Channel;
};

export function RoomChannelCard({ roomId, channel }: RoomChannelCardProps) {
  const ChannelIcon = channelIcons[channel.icon];

  return (
    <Link
      href={`/rooms/${roomId}/channels/${channel.id}`}
      className="group flex items-start gap-4 rounded-2xl border border-border/80 bg-surface p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md hover:shadow-night/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${channel.accent} text-swatch-foreground shadow-sm ring-1 ring-inset ring-night-foreground/20`}
      >
        <ChannelIcon className="h-5 w-5" aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-bold text-foreground">
            #{channel.name}
          </h3>
          {channel.unread > 0 && (
            <span
              aria-label={`${channel.unread} unread messages`}
              className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold leading-none text-primary-foreground shadow-sm shadow-primary/25"
            >
              {formatUnread(channel.unread)}
            </span>
          )}
        </div>

        <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
          {channel.description}
        </p>

        <p className="mt-2 truncate text-xs text-subtle-foreground">
          {getChannelPreview(channel)}
        </p>

        <div className="mt-2 flex items-center gap-3 text-[11px] font-medium text-subtle-foreground">
          <span className="inline-flex items-center gap-1">
            <MessageSquare className="h-3 w-3" aria-hidden="true" />
            Brainstorming chat
          </span>
          <span className="ml-auto">{getChannelTime(channel)}</span>
        </div>
      </div>
    </Link>
  );
}
