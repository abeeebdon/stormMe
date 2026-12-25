import type { ReactNode } from "react";
import { Hash, ListChecks, MessageSquare, Sparkles } from "lucide-react";
import Link from "next/link";

const highlights = [
  {
    icon: Sparkles,
    title: "Catch up on missed sessions",
    description: "Clear recaps of ideas, decisions and follow-ups.",
  },
  {
    icon: Hash,
    title: "Organize every brainstorm",
    description: "Boards, channels and agendas in one shared space.",
  },
  {
    icon: ListChecks,
    title: "Track ideas to done",
    description: "Owners, statuses and follow-ups that stay visible.",
  },
];

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <section className="min-h-dvh bg-surface-muted lg:grid lg:grid-cols-2">
      <aside className="relative hidden min-h-dvh overflow-hidden bg-purple-400/10 p-10 text-foreground lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-100 w-80 rounded-full bg-primary-surface  blur-2xl" />
        <div className="pointer-events-none absolute -bottom-28 -right-16 h-96 w-96 rounded-full bg-info/20 blur-3xl" />

        <Link
          href="/"
          className="relative flex w-fit items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <div className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-swatch-violet to-swatch-azure text-swatch-foreground shadow-lg shadow-primary/30">
            <MessageSquare className="size-6" aria-hidden="true" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            storm<span className="text-primary">Me </span>
          </span>
        </Link>

        <article className="relative my-10 max-w-lg">
          <p className="mt-6 text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Brainstorms that keep your team moving.
          </p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Organized sessions, instant recaps and tracked ideas in one focused
            workspace — so nothing gets lost when you miss a brainstorm.
          </p>

          <ul className="mt-8 space-y-4">
            {highlights.map(({ icon, title, description }) => {
              const Icon = icon;

              return (
                <li key={title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {title}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </article>

        <p className="relative text-xs text-muted-foreground">
          © stormMe. Built for teams that think out loud.
        </p>
      </aside>

      <main className="flex min-h-dvh flex-col justify-center px-4 py-8 sm:px-8 lg:px-10 xl:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="mb-6 flex w-fit items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-swatch-violet to-swatch-azure text-swatch-foreground shadow-lg shadow-primary/25">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-sm font-bold tracking-tight text-foreground">
              stormMe
            </span>
          </Link>

          <div className="rounded-3xl md:border border-border/80 md:bg-surface md:p-6 md:shadow-xl shadow-night/5 sm:p-8">
            {children}
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-subtle-foreground">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </main>
    </section>
  );
}
