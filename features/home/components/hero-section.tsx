import {
  ArrowRight,
  Heart,
  Lightbulb,
  Mic,
  Play,
  Send,
  Sparkles,
  Video,
} from "lucide-react";
import Link from "next/link";
import { CtaLink } from "./cta-link";
import { PhoneFrame } from "./phone-frame";

const voiceWaveform = [6, 12, 8, 16, 10, 18, 7, 13, 9, 15, 6, 11, 14, 8, 12];
const phoneWaveform = [5, 10, 6, 12, 8, 14, 6, 11, 7, 13, 5, 9];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-swatch-lavender/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-112 w-md rounded-full bg-swatch-azure/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-16 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary-strong/15 bg-night-foreground/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary-strong">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Collaborative brainstorming platform
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl xl:text-6xl">
            Say Hi! To Your
            <span className="block text-brand-primary-strong">
              Next Big Idea
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-7 text-brand-ink/70 sm:text-lg">
            Run organized brainstorming sessions, track every idea to done — and
            catch up on anything you missed in minutes, not hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaLink href="/register">
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
            <Link
              href="/rooms"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary-strong transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-strong"
            >
              Try the live demo
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-104 w-104 -translate-x-1/2 -translate-y-1/2 rounded-full bg-night-foreground/50 blur-2xl"
          />

          <div className="relative mx-auto flex max-w-md flex-col items-center gap-5 sm:block sm:h-140 sm:max-w-xl">
            <div
              aria-hidden="true"
              className="relative z-20 w-full max-w-xs rounded-2xl bg-surface p-4 shadow-xl shadow-night/10 ring-1 ring-night/5 sm:absolute sm:left-0 sm:top-8 sm:w-64"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-swatch-violet to-swatch-azure text-[10px] font-bold text-swatch-foreground">
                  S
                </span>
                <div>
                  <p className="text-xs font-semibold text-brand-ink">Sam</p>
                  <p className="text-[10px] text-brand-ink/45">
                    #launch-ideas · tracked idea
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-5 text-brand-ink/70">
                What if onboarding was a mini game? Pick a role and unlock a new
                channel as you go.
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-surface px-2 py-0.5 text-[10px] font-semibold text-brand-primary-strong">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                  In progress
                </span>
                <span className="text-[10px] font-medium text-brand-ink/45">
                  Owner · Sam
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="relative z-10 w-60 sm:absolute sm:right-0 sm:top-1/2 sm:w-64 sm:-translate-y-1/2 lg:w-72"
            >
              <PhoneFrame>
                <div className="flex items-center gap-2 border-b border-border px-3 pb-2.5 pt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-swatch-violet to-swatch-azure text-[10px] font-bold text-swatch-foreground">
                    IS
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-brand-ink">
                      Idea Sprint
                    </p>
                    <p className="flex items-center gap-1 text-[9px] font-medium text-brand-primary-strong">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                      Session recap ready
                    </p>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-surface text-brand-primary-strong">
                    <Video className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="space-y-2.5 px-3 py-3">
                  <div className="flex items-end gap-1.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet text-[8px] font-bold text-swatch-foreground">
                      MV
                    </span>
                    <div className="max-w-[78%]">
                      <p className="mb-0.5 text-[9px] font-semibold text-brand-ink/50">
                        Mavis
                      </p>
                      <div className="rounded-2xl rounded-bl-sm bg-surface-muted px-2.5 py-2 text-[11px] leading-4 text-brand-ink">
                        Here&apos;s the recap from Tuesday&apos;s session.
                      </div>
                      <p className="mt-0.5 text-[8px] text-brand-ink/40">
                        15:33
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[80%] text-right">
                      <div className="rounded-2xl rounded-br-sm bg-brand-primary-strong px-2.5 py-2 text-left text-[11px] leading-4 text-primary-foreground">
                        Any ideas for the launch?
                      </div>
                      <p className="mt-0.5 text-[8px] text-brand-ink/40">
                        16:33 · You
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end gap-1.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet text-[8px] font-bold text-swatch-foreground">
                      MV
                    </span>
                    <div className="flex-1 rounded-2xl rounded-bl-sm border border-brand-primary-strong/10 bg-brand-surface p-2">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-primary-strong text-brand-surface">
                          <Lightbulb className="h-3 w-3" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10px] font-semibold text-brand-ink">
                            Launch Week board
                          </p>
                          <p className="text-[8px] text-brand-ink/50">
                            4 ideas · 2 decisions · 16:35
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-end gap-1.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet text-[8px] font-bold text-swatch-foreground">
                      MV
                    </span>
                    <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-surface-muted px-2 py-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary-strong text-primary-foreground">
                        <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                      </span>
                      <span className="flex items-center gap-0.5">
                        {phoneWaveform.map((height, index) => (
                          <span
                            key={index}
                            style={{ height: `${height}px` }}
                            className="w-0.5 rounded-full bg-brand-primary-strong/40"
                          />
                        ))}
                      </span>
                      <span className="text-[8px] font-medium text-brand-ink/50">
                        0:12
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 border-t border-border px-3 py-2.5">
                  <span className="flex-1 rounded-full bg-surface-muted px-3 py-1.5 text-[9px] text-brand-ink/40">
                    Message #idea-sprint
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-primary-foreground">
                    <Send className="h-3 w-3" />
                  </span>
                </div>
              </PhoneFrame>
            </div>

            <div
              aria-hidden="true"
              className="relative z-20 hidden w-full max-w-xs rounded-2xl bg-surface p-4 shadow-xl shadow-night/10 ring-1 ring-night/5 sm:absolute sm:bottom-6 sm:left-0 sm:block sm:w-64"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-primary-foreground">
                  <Mic className="h-3.5 w-3.5" />
                </span>
                <span className="flex flex-1 items-center gap-0.75">
                  {voiceWaveform.map((height, index) => (
                    <span
                      key={index}
                      style={{ height: `${height}px` }}
                      className={`w-0.75 rounded-full ${
                        index < 8
                          ? "bg-brand-primary-strong"
                          : "bg-brand-primary-strong/25"
                      }`}
                    />
                  ))}
                </span>
                <span className="text-[10px] font-semibold text-brand-ink/50">
                  0:12
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br from-swatch-violet-soft to-swatch-azure text-[8px] font-bold text-swatch-foreground">
                    JJ
                  </span>
                  <span className="text-[10px] font-medium text-brand-ink/60">
                    JJK added a spark
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-surface px-2 py-0.5 text-[10px] font-semibold text-brand-primary-strong">
                  <Heart className="h-2.5 w-2.5 fill-current" />
                  12
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
