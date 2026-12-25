"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useDebounce } from "use-debounce";
import { Input } from "@/components/ui/input";
import { DiscoverRoomCard } from "./discover-room-card";
import { RoomCard } from "./room-card";
import { useGetAllDiscoverableRooms } from "../hooks/useGetRooms";
import { RoomCardSkeleton } from "./room-card-skeleton";

export function RoomSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounce(query, 300);
  const trimmed = debouncedQuery.trim().toLowerCase();
  const { data: rooms, isPending } = useGetAllDiscoverableRooms(trimmed);
  return (
    <section aria-labelledby="find-room-heading">
      <h2
        id="find-room-heading"
        className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground"
      >
        Find a room
      </h2>
      <p className="mt-1.5 max-w-lg text-sm leading-6 text-muted-foreground">
        First time here? Search by room or channel name, then join in one tap.
      </p>

      <div className="relative mt-3 max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle-foreground"
          aria-hidden="true"
        />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search rooms or channels"
          aria-label="Search rooms"
          className="h-10 rounded-xl bg-surface pl-9"
        />
      </div>
      {isPending ? (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <li key={index}>
              <RoomCardSkeleton />
            </li>
          ))}
        </ul>
      ) : rooms && rooms?.length > 0 ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {rooms.map((room) => (
            <li key={room.id}>
              {room.joined ? (
                <RoomCard room={room} />
              ) : (
                <DiscoverRoomCard room={room} />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 max-w-md rounded-2xl border border-dashed border-border-strong px-4 py-6 text-center text-sm text-muted-foreground">
          No rooms match &ldquo;{trimmed}&rdquo;. Try a channel name like
          &ldquo;design&rdquo;.
        </p>
      )}
    </section>
  );
}
