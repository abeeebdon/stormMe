import { EyeOff, Lock, Send, ShieldCheck, type LucideIcon } from "lucide-react";
import { PhoneFrame } from "./phone-frame";

type Safeguard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const safeguards: Safeguard[] = [
  {
    icon: ShieldCheck,
    title: "End-to-end encrypted by default",
    description: "Messages and files are locked before they leave your device.",
  },
  {
    icon: EyeOff,
    title: "No ads, no profiling",
    description: "Your ideas are never scanned or sold to anyone.",
  },
  {
    icon: Lock,
    title: "You choose who sees each session",
    description: "Private recaps, invite-only channels and expiring invites.",
  },
];

const ideaGrammar = [
  { name: "idea", body: "spark | note" },
  { name: "spark", body: "word | sketch" },
  { name: "note", body: "'(' idea* ')'" },
  { name: "sketch", body: "[A-Za-z]+ | [+-] [0-9]" },
];

const sharedAvatars = [
  { initials: "MC", accent: "from-swatch-violet to-swatch-violet-deep" },
  { initials: "LP", accent: "from-swatch-coral to-swatch-crimson" },
  { initials: "SA", accent: "from-swatch-azure to-swatch-violet-deep" },
];

export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="relative scroll-mt-24 overflow-hidden bg-surface py-20 text-brand-ink sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-swatch-lavender/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-swatch-azure/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary-strong/15 bg-brand-surface px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary-strong">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Private by design
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            End-to-end encryption keeps your rawest ideas{" "}
            <span className="text-brand-primary-strong">
              private &amp; safe
            </span>
          </h2>

          <p className="mt-5 max-w-md text-base leading-7 text-brand-ink/65">
            Every message, note and attachment is encrypted before it leaves
            your device. Share half-formed thoughts and wild pitches knowing
            they stay yours.
          </p>

          <ul className="mt-9 space-y-5">
            {safeguards.map((safeguard) => {
              const Icon = safeguard.icon;

              return (
                <li key={safeguard.title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-surface text-brand-primary-strong">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-brand-ink">
                      {safeguard.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-6 text-brand-ink/60">
                      {safeguard.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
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
                      Brainstorm Group
                    </p>
                    <p className="flex items-center gap-1 text-[9px] font-medium text-brand-primary-strong">
                      <Lock className="h-2.5 w-2.5" />
                      End-to-end encrypted
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-brand-primary-strong/15 bg-brand-surface px-2 py-1 text-[9px] font-semibold text-brand-primary-strong">
                    Add member
                  </span>
                </div>

                <div className="mt-3 rounded-2xl border border-border bg-brand-surface p-3">
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-ink/45">
                    Pinned note
                  </p>
                  <div className="font-mono text-[10px] leading-5">
                    {ideaGrammar.map((line) => (
                      <p key={line.name} className="whitespace-pre">
                        <span className="text-brand-primary-strong">
                          {line.name}
                        </span>
                        <span className="text-swatch-azure"> &lt;- </span>
                        <span className="text-brand-ink/60">{line.body}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-border bg-brand-surface px-3 py-2">
                  <div className="flex -space-x-1.5">
                    {sharedAvatars.map((avatar) => (
                      <span
                        key={avatar.initials}
                        className={`flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br ${avatar.accent} text-[7px] font-bold text-swatch-foreground ring-2 ring-brand-surface`}
                      >
                        {avatar.initials}
                      </span>
                    ))}
                  </div>
                  <p className="text-[9px] font-medium text-brand-ink/55">
                    Shared with 3 teammates
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2">
                  <Lock className="h-3 w-3 shrink-0 text-brand-primary-strong" />
                  <span className="flex-1 text-[9px] text-brand-ink/40">
                    Encrypted message…
                  </span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary text-primary-foreground">
                    <Send className="h-2.5 w-2.5" />
                  </span>
                </div>
              </div>
            </PhoneFrame>
          </div>

          <div
            aria-hidden="true"
            className="absolute -right-2 top-16 hidden items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-2 text-xs font-semibold text-brand-ink shadow-xl shadow-brand-ink/10 backdrop-blur sm:flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-brand-primary-strong" />
            Only your team can read this
          </div>
        </div>
      </div>
    </section>
  );
}
