import { api } from "@/lib/api";
import type { Room } from "../roomType";

/** Fetches the rooms the signed-in viewer is a member of (`GET /api/rooms`). */
export function getMyRooms(): Promise<Room[]> {
  return api<Room[]>("/rooms");
}

/** Fetches rooms the viewer can discover and join, optionally filtered by `q` (`GET /api/rooms/discoverable`). */
export function getAllRooms(): Promise<Room[]> {
  return api<Room[]>(`/rooms`);
}
export function getAllDiscoverableRooms(query?: string): Promise<Room[]> {
  const search = query ? `?q=${encodeURIComponent(query)}` : "";
  return api<Room[]>(`/rooms/discoverable${search}`);
}

/** Fetches a single room's details (`GET /api/rooms/:roomId`). */
export function getRoomsDetails(roomId: string): Promise<{ room: Room }> {
  return api<{ room: Room }>(`/rooms/${encodeURIComponent(roomId)}`);
}
