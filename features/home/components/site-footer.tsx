import Link from "next/link";
import { BrandMark } from "./brand-mark";

type FooterLink = {
  label: string;
  href: string;
};

type FooterColumn = {
  heading: string;
  links: FooterLink[];
};

const footerColumns: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Sessions", href: "#sessions" },
      { label: "Community", href: "#community" },
      { label: "Privacy", href: "#privacy" },
    ],
  },
  {
    heading: "Workspace demo",
    links: [
      { label: "Rooms", href: "/rooms" },
      { label: "Chat", href: "/chat" },
      { label: "Profiles", href: "/profiles" },
      { label: "Settings", href: "/settings" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "Forgot password", href: "/forgot-password" },
    ],
  },
];

const footerLinkClasses =
  "rounded-md text-sm text-brand-ink/60 transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary-strong";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-brand-surface text-brand-ink">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <BrandMark />
            <p className="mt-4 text-sm leading-6 text-brand-ink/65">
              Where scattered sparks become shared plans. Organized sessions,
              instant recaps and tracked ideas — private by design.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.heading}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/80">
                {column.heading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("#") ? (
                      <a href={link.href} className={footerLinkClasses}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={footerLinkClasses}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-brand-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 stormMe. Built for teams that think out loud.</p>
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            All systems operational
          </p>
        </div>
      </section>
    </footer>
  );
}
