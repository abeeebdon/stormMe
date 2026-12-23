"use client";

import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useState } from "react";
import { useDeleteRoomMutation } from "../hooks";

type DeleteRoomButtonProps = {
  roomId: string;
  roomName: string;
};

export function DeleteRoomButton({ roomId, roomName }: DeleteRoomButtonProps) {
  const deleteRoom = useDeleteRoomMutation();
  const [confirming, setConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setError(null);
    setIsDeleting(true);

    try {
      const result = await deleteRoom.mutateAsync(roomId);

      if (result.error) {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="outline"
        size="xs"
        onClick={() => setConfirming(true)}
        aria-label={`Delete ${roomName}`}
        className="rounded-lg text-destructive hover:bg-destructive-surface hover:text-destructive"
      >
        <Trash className="h-3 w-3" aria-hidden="true" />
        Delete
      </Button>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <span className="text-[11px] font-medium text-muted-foreground">
          Delete room?
        </span>
        <Button
          type="button"
          variant="destructive"
          size="xs"
          disabled={isDeleting}
          onClick={handleDelete}
          aria-label={`Confirm deleting ${roomName}`}
          className="rounded-lg"
        >
          {isDeleting ? "Deleting..." : "Confirm"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          disabled={isDeleting}
          onClick={() => setConfirming(false)}
          className="rounded-lg"
        >
          Cancel
        </Button>
      </div>
      {error && (
        <p
          role="alert"
          className="text-[11px] text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
