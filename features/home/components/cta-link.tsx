import Link from "next/link";
import type { ReactNode } from "react";

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
} as const;

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  size?: keyof typeof sizeClasses;
};

export function CtaLink({ href, children, size = "lg" }: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${sizeClasses[size]}`}
    >
      {children}
    </Link>
  );
}
