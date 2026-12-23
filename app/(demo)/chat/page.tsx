import { ChatListSidebar } from "@/features/chat/components/chat-list-sidebar";
import { chats } from "@/features/chat/data";
import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chat | stormMe",
  description: "Direct messages and recent conversations.",
};

export default function ChatPage() {
  const totalUnread = chats.reduce((total, chat) => total + chat.unread, 0);

  return (
    <div className="flex h-full min-h-0">
      <ChatListSidebar />

      <section
        aria-label="Conversation area"
        className="relative hidden min-w-0 flex-1 flex-col items-center justify-center overflow-hidden bg-surface-muted/70 px-8 py-12 text-center md:flex"
      >
        <div className="pointer-events-none absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-info/10 blur-3xl" />

        <div className="relative max-w-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-linear-to-br from-swatch-violet to-swatch-azure text-swatch-foreground shadow-xl shadow-primary/25">
            <MessageCircle className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-6 text-xl font-bold tracking-tight text-foreground">
            Select a conversation to start sharing ideas
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Choose a conversation from the sidebar to catch up on ideas and
            reply to your team.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-night-foreground/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-success" />
            {chats.length} conversations · {totalUnread} unread
          </div>
        </div>
      </section>
    </div>
  );
}
