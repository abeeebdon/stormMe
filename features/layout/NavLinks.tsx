"use client";

import {
  LayoutGrid,
  MessageCircle,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatUnread } from "../channels/icons";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { href: "/rooms", label: "Rooms", icon: LayoutGrid },
  { href: "/chat", label: "Chat", icon: MessageCircle },
  { href: "/profiles", label: "Profiles", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

const tooltipClasses =
  "pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-lg shadow-night/20 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavLinksProps = {
  variant: "sidebar" | "mobile";
  totalUnread: number;
};

export function NavLinks({ variant, totalUnread }: NavLinksProps) {
  const pathname = usePathname();

  if (variant === "sidebar") {
    return (
      <nav
        aria-label="Main navigation"
        className="flex w-full flex-1 flex-col items-center gap-2"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActivePath(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-brand-primary text-primary-foreground shadow-sm shadow-primary/25"
                  : "text-muted-foreground hover:bg-primary-surface hover:text-primary-strong"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {item.href === "/rooms" && totalUnread > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-none text-primary-foreground ring-2 ring-surface"
                >
                  {formatUnread(totalUnread)}
                </span>
              )}
              <span aria-hidden="true" className={tooltipClasses}>
                {item.label}
                <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-foreground" />
              </span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Mobile navigation"
      className="flex shrink-0 items-center justify-around border-t border-border/80 bg-surface px-2 py-2 md:hidden"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = isActivePath(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <span
              className={`relative flex h-8 w-8 items-center justify-center rounded-xl ${
                active ? "bg-primary-surface" : ""
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {item.href === "/rooms" && totalUnread > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-primary px-1 py-0.5 text-[9px] font-bold leading-none text-primary-foreground"
                >
                  {formatUnread(totalUnread)}
                </span>
              )}
            </span>
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
