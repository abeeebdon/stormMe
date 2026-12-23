import {
  ArrowRight,
  Mic,
  Phone,
  PhoneOff,
  Sparkles,
  Video,
} from "lucide-react";
import Link from "next/link";
import { CtaLink } from "./cta-link";
import { PhoneFrame } from "./phone-frame";

const callTiles = [
  { initials: "LP", accent: "from-swatch-coral to-swatch-crimson" },
  { initials: "SA", accent: "from-swatch-azure to-swatch-violet-deep" },
  { initials: "DP", accent: "from-swatch-azure to-swatch-navy" },
  { initials: "NL", accent: "from-swatch-violet-soft to-swatch-violet-deep" },
];

export function HuddleSection() {
  return (
    <section
      id="sessions"
      className="relative scroll-mt-24 overflow-hidden bg-brand-surface py-20 text-brand-ink sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-swatch-lavender/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-swatch-azure/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary-strong/15 bg-surface px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary-strong">
            <Video className="h-3.5 w-3.5" aria-hidden="true" />
            Run a session
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Run a focused session —{" "}
            <span className="text-brand-primary-strong">
              recap it in one tap!
            </span>
          </h2>

          <p className="mt-5 max-w-md text-base leading-7 text-brand-ink/65">
            From a quick huddle to a full workshop, keep every session organized
            with an agenda, live notes and an instant recap for anyone who could
            not make it.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaLink href="/register">
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
            <Link
              href="/chat"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary-strong transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-strong"
            >
              Peek at the chat demo
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-surface blur-3xl"
          />

          <div aria-hidden="true" className="relative mx-auto w-64 sm:w-72">
            <PhoneFrame>
              <div className="px-3 pb-4 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-brand-ink">
                      Launch sprint · Session 3
                    </p>
                    <p className="text-[9px] font-medium text-brand-primary-strong">
                      Agenda · 4 topics · 12:04
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-brand-primary-strong/15 bg-brand-surface px-2 py-1 text-[9px] font-semibold text-brand-primary-strong">
                    Agenda
                  </span>
                </div>

                <div className="relative mt-3 flex aspect-4/3 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-swatch-violet via-swatch-azure to-swatch-navy">
                  <span className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-night-foreground/15 blur-xl" />
                  <span className="absolute -bottom-12 -left-6 h-36 w-36 rounded-full bg-brand-surface/20 blur-xl" />
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-night-foreground/20 text-lg font-bold text-night-foreground backdrop-blur-sm">
                    MC
                  </span>
                  <span className="absolute bottom-2 left-2 rounded-full bg-night/40 px-2 py-0.5 text-[9px] font-medium text-night-foreground backdrop-blur">
                    Maya · Host
                  </span>
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-night/40 text-night-foreground backdrop-blur">
                    <Mic className="h-3 w-3" />
                  </span>
                </div>

                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {callTiles.map((tile) => (
                    <div
                      key={tile.initials}
                      className={`flex aspect-square items-center justify-center rounded-xl bg-linear-to-br ${tile.accent} text-[10px] font-bold text-swatch-foreground`}
                    >
                      {tile.initials}
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted text-brand-ink">
                    <Mic className="h-4 w-4" />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted text-brand-ink">
                    <Video className="h-4 w-4" />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg shadow-success/30">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-lg shadow-destructive/30">
                    <PhoneOff className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </PhoneFrame>
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-2 top-20 hidden items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-xs font-semibold text-brand-ink shadow-xl shadow-brand-ink/10 sm:flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-primary" />
            </span>
            5 teammates joined
          </div>

          <div
            aria-hidden="true"
            className="absolute -right-1 bottom-20 hidden items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-2 text-xs font-semibold text-brand-ink shadow-xl shadow-brand-ink/10 backdrop-blur sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-primary-strong" />
            Auto-recap on
          </div>
        </div>
      </div>
    </section>
  );
}
