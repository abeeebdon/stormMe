import {
  Bell,
  MessageSquare,
  Palette,
  Settings,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings | stormMe",
  description: "Manage your workspace preferences.",
};

type SettingRow = {
  label: string;
  value: string;
};

type SettingSection = {
  title: string;
  description: string;
  icon: LucideIcon;
  rows: SettingRow[];
};

const settingSections: SettingSection[] = [
  {
    title: "Notifications",
    description:
      "Choose how you want to hear about new ideas and session recaps.",
    icon: Bell,
    rows: [
      { label: "Desktop notifications", value: "Enabled" },
      { label: "Session recap alerts", value: "On" },
    ],
  },
  {
    title: "Appearance",
    description: "Personalize how the workspace looks to you.",
    icon: Palette,
    rows: [
      { label: "Theme", value: "System" },
      { label: "Accent color", value: "Indigo" },
    ],
  },
  {
    title: "Workspace",
    description: "Details about your current workspace.",
    icon: MessageSquare,
    rows: [
      { label: "Active workspace", value: "stormMe" },
      { label: "Visible channels", value: "5" },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="h-full overflow-y-auto bg-surface-muted/70">
      <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 md:py-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Workspace
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            Settings
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Manage your profile and workspace preferences.
          </p>
        </header>

        <section className="mt-6 rounded-3xl border border-border/80 bg-surface p-2 shadow-sm">
          <div className="flex items-center gap-3 rounded-2xl px-3 py-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-swatch-azure to-swatch-violet text-xs font-bold text-swatch-foreground shadow-sm">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                Jordan Davis
              </p>
              <p className="truncate text-xs text-muted-foreground">
                Product designer
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-success-surface px-2.5 py-1 text-[11px] font-semibold text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Online
            </span>
          </div>
        </section>

        <div className="mt-4 space-y-4">
          {settingSections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.title}
                className="rounded-3xl border border-border/80 bg-surface p-2 shadow-sm"
              >
                <div className="flex items-start gap-3 px-3 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-muted-foreground">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-foreground">
                      {section.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="mx-3 border-t border-border">
                  {section.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="text-muted-foreground">
                        {row.label}
                      </span>
                      <span className="shrink-0 rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-dashed border-border bg-night-foreground/60 p-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-surface text-primary">
            <Settings className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              More controls are on the way
            </p>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              These settings are currently a preview of your workspace
              preferences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
