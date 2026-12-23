"use client";

import { getUserById } from "@/features/channels/data";
import { UserAvatar } from "@/features/channels/components/user-avatar";
import { ChatListSidebar } from "@/features/chat/components/chat-list-sidebar";
import type { ChatMessage } from "@/features/chat/chatType";
import { getChatById } from "@/features/chat/data";
import { ArrowLeft, Send } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function ChatDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [sentMessages, setSentMessages] = useState<
    Record<string, ChatMessage[]>
  >({});
  const [messageText, setMessageText] = useState("");
  const chat = getChatById(id);

  if (!chat) {
    return (
      <div className="flex h-full items-center justify-center px-4 text-center">
        <div>
          <p className="text-lg font-bold text-foreground">
            Chat not found
          </p>
          <Link
            href="/chat"
            className="mt-2 inline-flex text-sm font-semibold text-primary hover:text-primary"
          >
            Back to chats
          </Link>
        </div>
      </div>
    );
  }

  const user = getUserById(chat.userId);
  const messages = [...chat.messages, ...(sentMessages[chat.id] ?? [])];
  const firstName = user.name.split(" ")[0] ?? user.name;

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = messageText.trim();

    if (!text) {
      return;
    }

    const time = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    const newMessage: ChatMessage = {
      id: `sent-${chat.id}-${Date.now()}`,
      senderId: "jordan",
      text,
      time,
    };

    setSentMessages((current) => ({
      ...current,
      [chat.id]: [...(current[chat.id] ?? []), newMessage],
    }));
    setMessageText("");
  };

  return (
    <div className="flex h-full min-h-0">
      <ChatListSidebar activeChatId={chat.id} hideOnMobile />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-surface">
        <header className="shrink-0 border-b border-border bg-surface px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/chat"
              aria-label="Back to chats"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-surface text-muted-foreground shadow-sm transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </Link>

            <div className="relative shrink-0">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br ${user.accent} text-xs font-bold text-swatch-foreground shadow-sm`}
              >
                {user.initials}
              </div>
              <span
                className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-surface ${
                  chat.online
                    ? "bg-success"
                    : "bg-border-strong"
                }`}
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="truncate text-base font-bold text-foreground sm:text-lg">
                {user.name}
              </h1>
              <p className="truncate text-xs text-muted-foreground">
                {chat.online ? "Online" : "Offline"} · {user.role}
              </p>
            </div>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto bg-surface-muted/70 px-4 py-5 sm:px-6">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
            {messages.map((message) => {
              const isMe = message.senderId === "jordan";
              const sender = getUserById(message.senderId);

              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-2.5 ${
                    isMe ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isMe && <UserAvatar userId={message.senderId} size="sm" />}
                  <div
                    className={`flex max-w-[82%] flex-col ${
                      isMe ? "items-end" : "items-start"
                    }`}
                  >
                    {!isMe && (
                      <span className="mb-1 ml-1 text-[11px] font-semibold text-muted-foreground">
                        {sender.name}
                      </span>
                    )}
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm leading-6 shadow-sm ${
                        isMe
                          ? "rounded-br-md bg-primary text-primary-foreground"
                          : "rounded-bl-md border border-border/80 bg-surface text-foreground"
                      }`}
                    >
                      {message.text}
                    </div>
                    <span className="mt-1 px-1 text-[10px] font-medium text-subtle-foreground">
                      {message.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSend}
          className="shrink-0 border-t border-border bg-surface p-3 sm:p-4"
        >
          <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border border-border/80 bg-surface-muted/70 p-1.5 pl-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
            <input
              type="text"
              value={messageText}
              onChange={(event) => setMessageText(event.target.value)}
              placeholder={`Message ${firstName}`}
              aria-label={`Message ${user.name}`}
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground outline-none placeholder:text-subtle-foreground"
            />
            <button
              type="submit"
              disabled={!messageText.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
