"use client";

import { roleLabels } from "@/features/auth/role";
import { getUserById } from "@/features/channels/data";

import { useAppSelector } from "@/store/hooks";
import { MyRooms } from "./MyRooms";
import { RoomSearch } from "./room-search";

export function RoomsScreen() {
  const viewer = useAppSelector((state) => state.auth.viewer);

  const viewerUser = getUserById(viewer.email);

  return (
    <div className="h-full overflow-y-auto bg-surface-muted/70">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:py-8">
        <header className="space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Your space
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
              Rooms
            </h1>
            <p className="mt-1.5 max-w-lg text-sm leading-6 text-muted-foreground">
              Everyone is a member — create a room and you become its room
              admin, so you can invite people, add channels and post questions.
            </p>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br ${viewerUser.accent} text-[9px] font-bold text-swatch-foreground`}
                aria-hidden="true"
              >
                {viewerUser.initials}
              </span>
              {viewer.email}
              <span className="rounded-full bg-primary-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-primary-strong">
                {roleLabels[viewer.role]}
              </span>
            </span>
          </div>
        </header>

        <div className="mt-6 space-y-8">
          <MyRooms />
          <RoomSearch />
        </div>
      </div>
    </div>
  );
}
