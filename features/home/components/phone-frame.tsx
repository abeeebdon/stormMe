import type { ReactNode } from "react";
import { PhoneStatusBar, type PhoneTone } from "./phone-status-bar";

type PhoneFrameProps = {
  children: ReactNode;
  tone?: PhoneTone;
  className?: string;
};

export function PhoneFrame({
  children,
  tone = "light",
  className = "",
}: PhoneFrameProps) {
  return (
    <div
      className={`relative rounded-[2.75rem] border-[7px] p-1 shadow-2xl ${
        tone === "dark"
          ? "border-night-foreground/15 bg-night-surface shadow-night/50"
          : "border-night-foreground/15 bg-night-surface shadow-night/25"
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-[2.15rem] ${
          tone === "dark" ? "bg-night text-night-foreground" : "bg-surface text-brand-ink"
        }`}
      >
        <PhoneStatusBar tone={tone} />
        {children}
      </div>
    </div>
  );
}
