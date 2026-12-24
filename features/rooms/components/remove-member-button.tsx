"use client";

import { Button } from "@/components/ui/button";
import { UserMinus } from "lucide-react";
import { useState } from "react";
import { useRemoveRoomMemberMutation } from "../hooks";

type RemoveMemberButtonProps = {
  roomId: string;
  email: string;
  name: string;
};

export function RemoveMemberButton({
  roomId,
  email,
  name,
}: RemoveMemberButtonProps) {
  const removeMember = useRemoveRoomMemberMutation();
  const [confirming, setConfirming] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRemove = async () => {
    setError(null);
    setIsRemoving(true);

    try {
      const result = await removeMember.mutateAsync({ roomId, email });

      if (result.error) {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsRemoving(false);
    }
  };

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="outline"
        size="xs"
        onClick={() => setConfirming(true)}
        aria-label={`Remove ${name} from the room`}
        className="rounded-lg text-destructive hover:bg-destructive-surface hover:text-destructive"
      >
        <UserMinus className="h-3 w-3" aria-hidden="true" />
        Remove
      </Button>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <span className="text-[11px] font-medium text-muted-foreground">
          Remove {name}?
        </span>
        <Button
          type="button"
          variant="destructive"
          size="xs"
          disabled={isRemoving}
          onClick={handleRemove}
          aria-label={`Confirm removing ${name} from the room`}
          className="rounded-lg"
        >
          {isRemoving ? "Removing..." : "Confirm"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          disabled={isRemoving}
          onClick={() => setConfirming(false)}
          className="rounded-lg"
        >
          Cancel
        </Button>
      </div>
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
