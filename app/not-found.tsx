import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-surface px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary-strong">
        stormMe
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-ink">
        This page wandered off
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-brand-ink/60">
        The page you are looking for does not exist, but your team&apos;s ideas
        are still where you left them.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Back to home
      </Link>
    </div>
  );
}
