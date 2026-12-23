import { ArrowRight, Clock, Lightbulb, Send, Users } from "lucide-react";
import Link from "next/link";
import { CtaLink } from "./cta-link";
import { PhoneFrame } from "./phone-frame";

export function BusinessSection() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="order-2 lg:order-1">
          <div aria-hidden="true" className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-surface blur-3xl"
            />

            <div className="relative mx-auto w-64 sm:w-72">
              <PhoneFrame>
                <div className="flex items-center gap-2 border-b border-border px-3 pb-2.5 pt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet text-[10px] font-bold text-swatch-foreground">
                    MV
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-brand-ink">Mavis</p>
                    <p className="text-[9px] font-medium text-brand-ink/45">
                      Updated an idea&apos;s status
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-surface px-2 py-1 text-[9px] font-semibold text-brand-primary-strong">
                    Board
                  </span>
                </div>

                <div className="space-y-2.5 bg-brand-surface/40 px-3 py-3">
                  <div className="flex items-end gap-1.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet text-[8px] font-bold text-swatch-foreground">
                      MV
                    </span>
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface p-2 shadow-sm">
                      <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-gradient-start via-gradient-via to-gradient-end">
                        <span className="absolute -right-4 -top-6 h-16 w-16 rounded-full bg-night-foreground/40 blur-lg" />
                        <span className="absolute -bottom-8 -left-4 h-20 w-20 rounded-full bg-night-foreground/30 blur-lg" />
                        <Lightbulb className="relative h-8 w-8 text-night-foreground drop-shadow" />
                        <span className="absolute left-1.5 top-1.5 rounded-full bg-night-foreground/80 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-brand-primary-strong">
                          Idea #24
                        </span>
                      </div>
                      <div className="px-1 pb-0.5 pt-2">
                        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-ink/60">
                          Wool jumper pricing
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-brand-primary-strong">
                          Target $5.70 USD
                        </p>
                        <div className="mt-1.5 flex items-center gap-2 text-[8px] font-medium text-brand-ink/45">
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-surface px-1.5 py-0.5 font-semibold text-brand-primary-strong">
                            <span className="h-1 w-1 rounded-full bg-brand-primary" />
                            In progress
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-2.5 w-2.5" />
                            Due Fri
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand-primary-strong px-2.5 py-2 text-[11px] leading-4 text-primary-foreground">
                      Love it — can we test this price this week?
                      <p className="mt-1 text-right text-[8px] text-night-foreground/60">
                        10:26
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end gap-1.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet text-[8px] font-bold text-swatch-foreground">
                      MV
                    </span>
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface px-2.5 py-2 text-[11px] leading-4 text-brand-ink shadow-sm">
                      Yes! Marked in progress and assigned to me.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 border-t border-border px-3 py-2.5">
                  <span className="flex-1 rounded-full bg-surface-muted px-3 py-1.5 text-[9px] text-brand-ink/40">
                    Reply to Mavis…
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-primary-foreground">
                    <Send className="h-3 w-3" />
                  </span>
                </div>
              </PhoneFrame>
            </div>

            <div
              aria-hidden="true"
              className="absolute -left-2 bottom-16 hidden items-center gap-2.5 rounded-2xl bg-surface px-3.5 py-2.5 shadow-xl shadow-night/15 ring-1 ring-night/5 sm:flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-surface text-brand-primary-strong">
                <Users className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold text-brand-ink">
                  Tracked this week
                </p>
                <p className="text-[9px] text-brand-ink/50">
                  12 ideas · 5 decisions
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary-strong">
            For teams &amp; professionals
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
            stormMe keeps your team&apos;s brainstorms organized — and every
            idea on track
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-brand-ink/65">
            Create a home for every session and project. Agendas, boards,
            decisions and follow-ups stay in one shared space — so anyone can
            catch up or jump back in without the endless follow-up.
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
              See the chat demo
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
