"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "./brand-mark";
import { CtaLink } from "./cta-link";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#sessions", label: "Sessions" },
  { href: "#community", label: "Community" },
  { href: "#privacy", label: "Privacy" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-primary-strong/10 bg-brand-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-ink/70 transition-colors hover:text-brand-primary-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary-strong"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="text-sm font-medium text-brand-ink/70 transition-colors hover:text-brand-primary-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary-strong"
          >
            Sign in
          </Link>
          <CtaLink href="/register" size="md">
            Get Started
          </CtaLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-primary-strong/15 bg-night-foreground/70 text-brand-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-strong lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-brand-primary-strong/10 bg-brand-surface px-4 pb-6 pt-3 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-brand-ink/80 transition-colors hover:bg-night-foreground/60 hover:text-brand-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-strong"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-primary-strong/10 pt-4">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full px-4 py-2.5 text-center text-sm font-semibold text-brand-primary-strong transition-colors hover:bg-night-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-strong"
            >
              Sign in
            </Link>
            <CtaLink href="/register" size="md">
              Get Started
            </CtaLink>
          </div>
        </div>
      )}
    </header>
  );
}
