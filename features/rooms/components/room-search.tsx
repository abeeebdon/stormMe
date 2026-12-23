"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DiscoverRoomCard } from "./discover-room-card";
import { RoomCard } from "./room-card";
import type { Room } from "../roomType";
import { useGetAllRooms } from "../hooks/useGetRooms";

type RoomSearchProps = {
  rooms: Room[];
};

export function RoomSearch({ rooms }: RoomSearchProps) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const needle = trimmed.toLowerCase();
  const { data, isPending } = useGetAllRooms();
  console.log(data);
  const results = useMemo(() => {
    if (!needle) {
      return rooms.filter((room) => !room.joined);
    }

    return rooms.filter((room) => {
      const haystack = [
        room.name,
        room.description,
        ...room.channels.map((channel) => channel.name),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [rooms, needle]);
  console.log(results);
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

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {results.map((room) => (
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
