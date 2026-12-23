"use client";

import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

type RoomInviteLinkProps = {
  roomId: string;
  inviteCode: string;
};

function subscribe() {
  return () => {};
}

export function RoomInviteLink({ roomId, inviteCode }: RoomInviteLinkProps) {
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => "",
  );
  const [copied, setCopied] = useState(false);

  const path = `/join/${roomId}?invite=${inviteCode}`;
  const link = origin ? `${origin}${path}` : path;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface-muted p-1.5 pl-3">
      <code
        title={link}
        className="min-w-0 flex-1 truncate text-xs text-muted-foreground"
      >
        {link}
      </code>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopy}
        className="shrink-0 rounded-xl"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy link"}
      </Button>
    </div>
  );
}
