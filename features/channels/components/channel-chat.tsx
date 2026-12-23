"use client";

import type { Channel } from "@/features/channels/channelType";
import { channelIcons, formatUnread } from "@/features/channels/icons";
import { usePostAnswerMutation } from "@/features/rooms/hooks";
import { ArrowLeft, Star, Users } from "lucide-react";
import Link from "next/link";
import { ChannelFeed } from "./channel-feed";
import { QuestionComposer } from "./question-composer";
import { ThreadPanel } from "./thread-panel";

type ChannelChatProps = {
  roomId: string;
  channel: Channel;
  canPostQuestions: boolean | undefined;
  selectedMessageId?: string | null;
};

export function ChannelChat({
  roomId,
  channel,
  canPostQuestions,
  selectedMessageId = null,
}: ChannelChatProps) {
  const postAnswer = usePostAnswerMutation();
  const ChannelIcon = channelIcons[channel.icon];
  const hasUnread = channel.unread > 0;
  const selectedMessage = selectedMessageId
    ? (channel.messages.find((message) => message.id === selectedMessageId) ??
      null)
    : null;

  const handleAddAnswer = async (messageId: string, text: string) => {
    try {
      const result = await postAnswer.mutateAsync({
        roomId,
        channelId: channel.id,
        messageId,
        text,
      });

      return result.error ?? null;
    } catch {
      return "Something went wrong. Please try again.";
    }
  };

  return (
    <div className="relative flex h-full min-h-0 min-w-0 flex-1">
      <section
        aria-labelledby="channel-heading"
        className="flex min-h-0 min-w-0 flex-1 flex-col bg-surface md:bg-surface-muted/70"
      >
        <header className="shrink-0 border-b border-border bg-surface px-4 py-4 md:border-border/70 md:px-6 md:py-4">
          <div className="flex items-center gap-3">
            <Link
              href={`/rooms/${roomId}`}
              aria-label="Back to room channels"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-surface text-muted-foreground shadow-sm transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </Link>

            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${channel.accent} text-swatch-foreground shadow-sm ring-1 ring-inset ring-night-foreground/20`}
            >
              <ChannelIcon className="h-5 w-5" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h1
                  id="channel-heading"
                  className="truncate text-lg font-bold tracking-tight text-foreground md:text-xl"
                >
                  #{channel.name}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  <Users className="h-3 w-3" aria-hidden="true" />
                  {channel.memberCount}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  <Star className="h-3 w-3" aria-hidden="true" />
                  {channel.favoriteCount}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {channel.description}
              </p>
            </div>

            {hasUnread && (
              <span
                aria-label={`${channel.unread} unread messages`}
                className="inline-flex min-w-7 shrink-0 items-center justify-center rounded-full bg-primary px-2.5 py-1.5 text-xs font-bold leading-none text-primary-foreground shadow-sm shadow-primary/25"
              >
                {formatUnread(channel.unread)}
              </span>
            )}
          </div>
        </header>

        <ChannelFeed
          roomId={roomId}
          channel={channel}
          selectedMessageId={selectedMessageId}
        />

        {canPostQuestions ? (
          <QuestionComposer roomId={roomId} channelId={channel.id} />
        ) : (
          <p className="shrink-0 border-t border-border/80 bg-surface px-4 py-3 text-center text-xs text-muted-foreground">
            Only room admins can post questions. Open any question and add your
            answer in the thread.
          </p>
        )}
      </section>

      {selectedMessage && (
        <ThreadPanel
          key={selectedMessage.id}
          roomId={roomId}
          channel={channel}
          message={selectedMessage}
          replies={selectedMessage.replies ?? []}
          onAddAnswer={handleAddAnswer}
        />
      )}
    </div>
  );
}
