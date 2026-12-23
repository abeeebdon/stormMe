import {
  ArrowRight,
  ExternalLink,
  Hash,
  ListChecks,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Sparkles,
    title: "Catch up on missed sessions",
    description:
      "Get a clear recap of the ideas, decisions and follow-ups from any session you missed — in minutes, not hours.",
  },
  {
    icon: Hash,
    title: "Organize every brainstorm",
    description:
      "Structure sessions with boards, channels and themes so ideas stay easy to find and revisit.",
  },
  {
    icon: ListChecks,
    title: "Track ideas to done",
    description:
      "Assign owners, set statuses and follow up on decisions so great ideas do not stall after the call.",
  },
];

export function FeatureShowcaseSection() {
  return (
    <section id="features" className="scroll-mt-24 bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary-strong">
            Catch up · Organize · Track
          </p>
          <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-brand-ink sm:text-3xl lg:text-[2rem]">
            Never wade through a missed brainstorming session again —{" "}
            <span className="text-brand-primary-strong">
              stormMe turns hours of talk into a recap you can scan in minutes.
            </span>
          </h2>

          <ul className="mt-9 space-y-5">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <li key={feature.title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-surface text-brand-primary-strong">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-brand-ink">
                      {feature.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-6 text-brand-ink/60">
                      {feature.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/rooms"
            className="group mt-9 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary-strong transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-strong"
          >
            Explore the workspace
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto w-full max-w-md sm:h-120 sm:max-w-lg"
        >
          <div className="relative z-10 mx-auto w-full max-w-sm rounded-3xl bg-brand-surface p-4 shadow-xl shadow-night/10 ring-1 ring-brand-primary-strong/10 sm:absolute sm:right-0 sm:top-8 sm:mx-0 sm:w-80">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-brand-ink">
                  Launch sprint · Session 3
                </p>
                <p className="text-[10px] text-brand-ink/50">
                  Agenda · 4 topics · Recap on
                </p>
              </div>
              <div className="flex -space-x-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-swatch-violet to-swatch-violet-deep text-[8px] font-bold text-swatch-foreground ring-2 ring-brand-surface">
                  MC
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-swatch-coral to-swatch-crimson text-[8px] font-bold text-swatch-foreground ring-2 ring-brand-surface">
                  LP
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-swatch-azure to-swatch-violet-deep text-[8px] font-bold text-swatch-foreground ring-2 ring-brand-surface">
                  SA
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface px-3 py-2 text-[11px] leading-4 text-brand-ink shadow-sm">
                Topic 2: can we cut onboarding to three steps?
                <p className="mt-1 text-right text-[8px] text-brand-ink/40">
                  16:18
                </p>
              </div>
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand-primary-strong px-3 py-2 text-[11px] leading-4 text-primary-foreground shadow-sm">
                Yes — prototyping Friday. Adding it to the recap.
                <p className="mt-1 text-right text-[8px] text-night-foreground/60">
                  16:22
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-night-foreground/70 px-2.5 py-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br from-swatch-green-deep to-swatch-blue text-[8px] font-bold text-swatch-foreground">
                  LL
                </span>
                <p className="text-[10px] text-brand-ink/60">
                  <span className="font-semibold text-brand-ink">Lauren</span>{" "}
                  tracked this idea · Owner: Leo
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto mt-4 flex w-fit items-center gap-2 rounded-2xl bg-surface px-3.5 py-2.5 shadow-lg shadow-night/10 ring-1 ring-night/5 sm:absolute sm:left-0 sm:top-0 sm:mx-0 sm:mt-0">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-swatch-violet-soft to-swatch-azure text-[8px] font-bold text-swatch-foreground">
              JJ
            </span>
            <p className="text-[10px] font-medium text-brand-ink/70">
              <span className="font-semibold text-brand-ink">JJK</span> caught
              up in{" "}
              <span className="font-semibold text-brand-primary-strong">
                2 min
              </span>
            </p>
          </div>

          <div className="relative z-20 mx-auto mt-4 w-full max-w-xs rounded-3xl bg-brand-primary-strong p-5 text-primary-foreground shadow-xl shadow-brand-primary-strong/25 sm:absolute sm:bottom-4 sm:left-0 sm:mx-0 sm:mt-0 sm:w-72">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-night-foreground/15">
                <Sparkles className="h-5 w-5 text-brand-surface" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-surface/70">
                  Session recap
                </p>
                <p className="mt-1 text-base font-bold leading-tight">
                  Launch sprint · Recap
                </p>
                <p className="mt-1.5 text-xs leading-5 text-brand-surface/80">
                  14 ideas · 4 decisions · 6 follow-ups, ready to scan.
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-night-foreground/15 pt-3">
              <span className="truncate text-[11px] font-medium text-brand-surface/80">
                stormme.app/sessions/launch-sprint
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-brand-surface/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
