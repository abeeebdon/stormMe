"use client";

import { getUserById } from "@/features/channels/data";
import { chats, getChatPreview } from "@/features/chat/data";
import { MessageCircle, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type ChatListSidebarProps = {
  activeChatId?: string;
  hideOnMobile?: boolean;
};

export function ChatListSidebar({
  activeChatId,
  hideOnMobile = false,
}: ChatListSidebarProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const totalUnread = chats.reduce((total, chat) => total + chat.unread, 0);

  const filteredChats = normalizedQuery
    ? chats.filter((chat) => {
        const user = getUserById(chat.userId);

        return (
          user.name.toLowerCase().includes(normalizedQuery) ||
          getChatPreview(chat).toLowerCase().includes(normalizedQuery)
        );
      })
    : chats;

  return (
    <aside
      aria-label="Chat list"
      className={`${
        hideOnMobile ? "hidden md:flex" : "flex"
      } min-h-0 flex-1 flex-col border-r border-border/80 bg-surface md:w-80 md:flex-none lg:w-88`}
    >
      <header className="shrink-0 border-b border-border px-4 pb-4 pt-5 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Workspace
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
              Chats
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              {chats.length} conversations · {totalUnread} unread
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-primary-foreground shadow-lg shadow-primary/25">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search chats"
            aria-label="Search chats"
            className="w-full rounded-2xl border border-border bg-surface-muted py-2.5 pl-10 pr-3.5 text-sm text-foreground outline-none transition placeholder:text-subtle-foreground focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {filteredChats.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-muted text-subtle-foreground">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm font-semibold text-foreground">
              No chats found
            </p>
            <p className="mt-1 text-xs text-subtle-foreground">
              Try searching for a different name or message.
            </p>
          </div>
        ) : (
          <ul className="p-2">
            {filteredChats.map((chat) => {
              const user = getUserById(chat.userId);
              const hasUnread = chat.unread > 0;
              const isActive = chat.id === activeChatId;

              return (
                <li key={chat.id}>
                  <Link
                    href={`/chat/${chat.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? "bg-primary-surface ring-1 ring-primary/30"
                        : "hover:bg-surface-muted"
                    }`}
                  >
                    <div className="relative shrink-0">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br ${user.accent} text-xs font-bold text-swatch-foreground shadow-sm`}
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
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`truncate text-sm ${
                            hasUnread || isActive
                              ? "font-bold text-foreground"
                              : "font-semibold text-foreground"
                          }`}
                        >
                          {user.name}
                        </p>
                        <span
                          className={`shrink-0 text-[11px] font-medium ${
                            hasUnread
                              ? "text-primary"
                              : "text-subtle-foreground"
                          }`}
                        >
                          {chat.time}
                        </span>
                      </div>

                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <p className="truncate text-[13px] text-muted-foreground">
                          {getChatPreview(chat)}
                        </p>
                        {hasUnread && (
                          <span
                            aria-label={`${chat.unread} unread messages`}
                            className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold leading-none text-primary-foreground shadow-sm shadow-primary/25"
                          >
                            {chat.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
