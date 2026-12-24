"use client";

import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { usePromoteRoomMemberMutation } from "../hooks";

type PromoteMemberButtonProps = {
  roomId: string;
  email: string;
  name: string;
};

export function PromoteMemberButton({
  roomId,
  email,
  name,
}: PromoteMemberButtonProps) {
  const promote = usePromoteRoomMemberMutation();
  const [error, setError] = useState<string | null>(null);
  const [isPromoting, setIsPromoting] = useState(false);

  const handlePromote = async () => {
    setError(null);
    setIsPromoting(true);

    try {
      const result = await promote.mutateAsync({ roomId, email, name });

      if (result.error) {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsPromoting(false);
    }
  };

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <Button
        type="button"
        variant="outline"
        size="xs"
        onClick={handlePromote}
        disabled={isPromoting}
        aria-label={`Make ${email} a room admin`}
        className="rounded-lg"
      >
        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
        {isPromoting ? "Promoting..." : "Make admin"}
      </Button>
      {error && (
        <p
          role="alert"
          className="max-w-40 text-right text-[10px] text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
