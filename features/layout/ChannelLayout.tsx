import type { ReactNode } from "react";
import Link from "next/link";
import { getUserById } from "../channels/data";
import { roleLabels, type Viewer } from "../auth/role";
import { NavLinks } from "./NavLinks";
import { SignOutButton } from "./sign-out-button";
import { useAppSelector } from "@/store/hooks";

function getTooltipClasses() {
  return "pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-lg shadow-night/20 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100";
}

type ChannelLayoutProps = {
  children: ReactNode;
  roomCount: number;
  channelCount: number;
  unread: number;
};

export function ChannelLayout({
  children,
  roomCount,
  channelCount,
  unread,
}: ChannelLayoutProps) {
  const viewer = useAppSelector((state) => state.auth.viewer);
  const totalUnread = unread;
  const totalChannels = channelCount;
  const viewerUser = getUserById(viewer?.email ?? "");

  return (
    <section className="flex h-dvh justify-center bg-surface-strong/70">
      <div className="flex h-full w-full max-w-400 flex-col overflow-hidden bg-surface-muted shadow-2xl shadow-night/10 xl:border-x xl:border-border/80">
        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-18 shrink-0 flex-col items-center border-r border-border/80 bg-surface px-2 py-4 md:flex">
            <NavLinks variant="sidebar" totalUnread={totalUnread} />

            <div className="mt-auto flex flex-col items-center gap-2">
              <SignOutButton />

              <Link
                href="/profiles"
                className={`group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br ${viewerUser.accent} text-[11px] font-bold text-swatch-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
              >
                {viewerUser.initials}
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-success" />
                <span aria-hidden="true" className={getTooltipClasses()}>
                  {viewerUser.name} · {viewer?.role}
                  <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-foreground" />
                </span>
              </Link>
            </div>
          </aside>

          <main className="min-h-0 min-w-0 flex-1 overflow-hidden">
            {children}
          </main>
        </div>

        <footer className="flex h-10 shrink-0 items-center justify-between gap-3 border-t border-border/80 bg-surface px-4 text-[11px] text-subtle-foreground sm:px-6">
          <p className="truncate">
            stormMe · {roomCount} rooms · {totalChannels} channels ·{" "}
            {totalUnread} unread
          </p>
          <p className="flex shrink-0 items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            <span className="hidden sm:inline">All systems operational</span>
            <span className="sm:hidden">Online</span>
          </p>
        </footer>

        <NavLinks variant="mobile" totalUnread={totalUnread} />
      </div>
    </section>
  );
}
