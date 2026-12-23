import { Lightbulb } from "lucide-react";
import Link from "next/link";

type BrandMarkProps = {
  tone?: "light" | "dark";
};

export function BrandMark({ tone = "light" }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={`flex w-fit items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 ${
        tone === "dark"
          ? "focus-visible:outline-brand-surface"
          : "focus-visible:outline-brand-primary-strong"
      }`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary-strong text-brand-surface shadow-md shadow-brand-primary-strong/25">
        <Lightbulb className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <span
        className={`text-lg font-bold tracking-tight ${
          tone === "dark" ? "text-night-foreground" : "text-brand-ink"
        }`}
      >
        stormMe
      </span>
    </Link>
  );
}
