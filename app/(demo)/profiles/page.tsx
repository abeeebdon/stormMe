import { AtSign } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profiles | stormMe",
  description: "Meet the people in your workspace.",
};

const profiles = [
  {
    name: "Jordan Davis",
    role: "Product designer",
    email: "jordan@stormme.app",
    initials: "JD",
    accent: "from-swatch-azure to-swatch-violet",
    status: "Online",
    isYou: true,
  },
  {
    name: "Maya Chen",
    role: "Product manager",
    email: "maya@stormme.app",
    initials: "MC",
    accent: "from-swatch-violet to-swatch-violet-deep",
    status: "Online",
    isYou: false,
  },
  {
    name: "Leo Park",
    role: "Design lead",
    email: "leo@stormme.app",
    initials: "LP",
    accent: "from-swatch-coral to-swatch-crimson",
    status: "Online",
    isYou: false,
  },
  {
    name: "Sara Ahmed",
    role: "Marketing",
    email: "sara@stormme.app",
    initials: "SA",
    accent: "from-swatch-azure to-swatch-violet-deep",
    status: "Away",
    isYou: false,
  },
  {
    name: "Dev Patel",
    role: "Engineering",
    email: "dev@stormme.app",
    initials: "DP",
    accent: "from-swatch-azure to-swatch-navy",
    status: "Offline",
    isYou: false,
  },
  {
    name: "Nina Lopez",
    role: "Customer success",
    email: "nina@stormme.app",
    initials: "NL",
    accent: "from-swatch-green to-swatch-forest",
    status: "Online",
    isYou: false,
  },
];

function getStatusClasses(status: string) {
  if (status === "Online") {
    return "bg-success-surface text-success";
  }
  if (status === "Away") {
    return "bg-warning-surface text-warning";
  }
  return "bg-surface-muted text-muted-foreground";
}

export default function ProfilesPage() {
  return (
    <div className="h-full overflow-y-auto bg-surface-muted/70">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:py-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Workspace
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            Profiles
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Meet the people behind the brainstorms.
          </p>
        </header>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((profile) => (
            <article
              key={profile.email}
              className="rounded-2xl border border-border/80 bg-surface p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br ${profile.accent} text-xs font-bold text-swatch-foreground shadow-sm`}
                >
                  {profile.initials}
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClasses(
                    profile.status,
                  )}`}
                >
                  {profile.status}
                </span>
              </div>

              <h2 className="mt-4 flex flex-wrap items-center gap-2 text-base font-bold text-foreground">
                {profile.name}
                {profile.isYou && (
                  <span className="rounded-full bg-primary-surface px-2 py-0.5 text-[10px] font-semibold text-primary">
                    You
                  </span>
                )}
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {profile.role}
              </p>
              <p className="mt-3 flex items-center gap-1.5 truncate text-xs text-subtle-foreground">
                <AtSign className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{profile.email}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
