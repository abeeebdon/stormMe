"use client";

import Link from "next/link";
import { Send, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { Channel, Message, ThreadReply } from "../channelType";
import { getUserById } from "../data";
import { AttachmentCard } from "./attachment-card";
import { UserAvatar } from "./user-avatar";

type ThreadPanelProps = {
  roomId: string;
  channel: Channel;
  message: Message;
  replies: ThreadReply[];
  onAddAnswer: (messageId: string, text: string) => Promise<string | null>;
};

export function ThreadPanel({
  roomId,
  channel,
  message,
  replies,
  onAddAnswer,
}: ThreadPanelProps) {
  const [replyText, setReplyText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const author = getUserById(message.authorId);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = replyText.trim();

    if (!text) {
      return;
    }

    setError(null);
    setIsSending(true);
    const failure = await onAddAnswer(message.id, text);
    setIsSending(false);

    if (failure) {
      setError(failure);
      return;
    }

    setReplyText("");
  };

  return (
    <aside
      aria-label={`Answers to the question from ${author.name}`}
      className="absolute inset-0 z-30 flex min-h-0 w-full flex-col border-l border-border/80 bg-surface shadow-2xl xl:static xl:z-auto xl:w-96 xl:shrink-0 xl:shadow-none"
    >
      <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border px-4">
        <div className="min-w-0">
          <h2 className="text-base font-bold text-foreground">
            Thread
          </h2>
          <p className="truncate text-xs text-subtle-foreground">
            #{channel.name}
          </p>
        </div>
        <Link
          href={`/rooms/${roomId}/channels/${channel.id}`}
          aria-label="Close thread"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-subtle-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </Link>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div className="flex items-start gap-3">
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
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {message.text}
            </p>
            {message.attachments?.map((attachment) => (
              <AttachmentCard key={attachment.id} attachment={attachment} />
            ))}
          </div>
        </div>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-surface-strong" />
          <span
            aria-live="polite"
            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle-foreground"
          >
            {replies.length} {replies.length === 1 ? "answer" : "answers"}
          </span>
          <div className="h-px flex-1 bg-surface-strong" />
        </div>

        {replies.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-4 py-8 text-center">
            <p className="text-sm font-semibold text-muted-foreground">
              No answers yet
            </p>
            <p className="mt-1 text-xs text-subtle-foreground">
              Be the first to answer this question below.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {replies.map((reply) => {
              const replyAuthor = getUserById(reply.authorId);

              return (
                <li key={reply.id} className="flex items-start gap-3">
                  <UserAvatar userId={reply.authorId} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[13px] font-bold text-foreground">
                        {replyAuthor.name}
                      </span>
                      <span className="text-[11px] font-medium text-subtle-foreground">
                        {reply.time}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {reply.text}
                    </p>
                    {reply.attachments?.map((attachment) => (
                      <AttachmentCard
                        key={attachment.id}
                        attachment={attachment}
                      />
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="shrink-0 border-t border-border p-3"
      >
        <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface-muted/70 p-1.5 pl-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
          <input
            type="text"
            value={replyText}
            onChange={(event) => setReplyText(event.target.value)}
            placeholder="Write an answer…"
            aria-label={`Answer the question from ${author.name}`}
            className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-subtle-foreground"
          />
          <button
            type="submit"
            disabled={isSending || !replyText.trim()}
            aria-label="Send answer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {error && (
          <p
            role="alert"
            className="mt-1.5 text-xs text-destructive"
          >
            {error}
          </p>
        )}
      </form>
    </aside>
  );
}
