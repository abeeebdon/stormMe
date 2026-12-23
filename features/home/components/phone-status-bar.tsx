import { BatteryFull, Signal, Wifi } from "lucide-react";

export type PhoneTone = "light" | "dark";

export function PhoneStatusBar({ tone = "light" }: { tone?: PhoneTone }) {
  return (
    <div
      className={`relative flex items-center justify-between px-5 pb-1.5 pt-2.5 text-[10px] font-semibold ${
        tone === "dark" ? "text-night-foreground" : "text-brand-ink"
      }`}
    >
      <span>9:41</span>
      <span
        aria-hidden="true"
        className={`absolute left-1/2 top-1.5 h-4 w-16 -translate-x-1/2 rounded-full ${
          tone === "dark" ? "bg-night ring-1 ring-night-foreground/10" : "bg-night-surface"
        }`}
      />
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <Signal className="h-3 w-3" />
        <Wifi className="h-3 w-3" />
        <BatteryFull className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}
