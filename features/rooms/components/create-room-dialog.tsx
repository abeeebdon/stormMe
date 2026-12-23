"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CreateRoomForm } from "./create-room-form";

type CreateRoomDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateRoomDialog({
  open,
  onOpenChange,
}: CreateRoomDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create a room</DialogTitle>
          <DialogDescription>
            Creating a room makes you its room admin — invite people, add
            channels and post the questions everyone answers.
          </DialogDescription>
        </DialogHeader>
        <CreateRoomForm />
      </DialogContent>
    </Dialog>
  );
}
