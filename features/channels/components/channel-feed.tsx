import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Channel } from "../channelType";
import { getUserById } from "../data";
import { channelIcons } from "../icons";
import { AttachmentCard } from "./attachment-card";
import { UserAvatar } from "./user-avatar";

type ChannelFeedProps = {
  roomId: string;
  channel: Channel;
  selectedMessageId: string | null;
};

export function ChannelFeed({
  roomId,
  channel,
  selectedMessageId,
}: ChannelFeedProps) {
  const ChannelIcon = channelIcons[channel.icon];

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-5 md:px-6">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-start gap-3 px-2 pb-5 pt-1">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${channel.accent} text-swatch-foreground shadow-sm ring-1 ring-inset ring-night-foreground/20`}
          >
            <ChannelIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-foreground">
              Welcome to #{channel.name}
            </h2>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              This is the start of the #{channel.name} channel. Open any
              question to read the answers or add your own.
            </p>
          </div>
        </div>

        <ul className="space-y-1">
          {channel.messages.map((message) => {
            const author = getUserById(message.authorId);
            const isSelected = message.id === selectedMessageId;
            const messageReplies = message.replies ?? [];
            const lastReply = messageReplies[messageReplies.length - 1];

            return (
              <li key={message.id}>
                <Link
                  href={`/rooms/${roomId}/channels/${channel.id}/messages/${message.id}`}
                  aria-current={isSelected ? "page" : undefined}
                  className={`group relative flex w-full items-start gap-3 rounded-2xl px-2 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? "bg-primary-surface/80 ring-1 ring-primary/30"
                      : "hover:bg-surface-muted/80"
                  }`}
                >
                  <UserAvatar userId={message.authorId} size="md" />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-sm font-bold text-foreground">
                        {author.name}
                      </span>
                      <span className="text-[11px] font-medium text-subtle-foreground">
                        {message.time}
                      </span>
                    </div>

                    <p className="mt-1 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                      {message.text}
                    </p>

                    {message.attachments?.map((attachment) => (
                      <AttachmentCard
                        key={attachment.id}
                        attachment={attachment}
                      />
                    ))}

                    {message.reactions && message.reactions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {message.reactions.map((reaction, index) => (
                          <span
                            key={`${reaction.emoji}-${index}`}
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold text-muted-foreground shadow-sm"
                          >
                            <span>{reaction.emoji}</span>
                            <span>{reaction.count}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {messageReplies.length > 0 && (
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="flex -space-x-1.5">
                          {messageReplies.slice(0, 2).map((reply) => (
                            <span
                              key={reply.id}
                              className="rounded-full ring-2 ring-surface"
                            >
                              <UserAvatar userId={reply.authorId} size="sm" />
                            </span>
                          ))}
                        </span>
                        <span className="font-semibold text-primary">
                          {messageReplies.length}{" "}
                          {messageReplies.length === 1 ? "answer" : "answers"}
                        </span>
                        {lastReply && (
                          <span className="text-subtle-foreground">
                            Last answer at {lastReply.time}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-2.5 inline-flex items-center gap-1 rounded-lg border border-border/80 bg-surface px-2 py-1 text-[11px] font-semibold text-muted-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Thread</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
