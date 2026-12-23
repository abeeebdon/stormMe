import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type RoomMissingProps = {
  title?: string;
  description?: string;
};

export function RoomMissing({
  title = "Room not found",
  description = "This room does not exist, or you are not a member of it yet.",
}: RoomMissingProps) {
  return (
    <div className="flex h-full items-center justify-center overflow-y-auto bg-surface-muted/70 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-border/80 bg-surface p-6 text-center shadow-sm">
        <h1 className="text-lg font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
        <Link
          href="/rooms"
          className={buttonVariants({
            className: "mt-5 h-10 w-full rounded-xl text-sm font-semibold",
          })}
        >
          Back to rooms
        </Link>
      </div>
    </div>
  );
}
