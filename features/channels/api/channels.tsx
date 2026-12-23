import { api } from "@/lib/api";
import type { Channel } from "../channelType";

/** Fetches a single channel with its questions & answers (`GET /api/rooms/:roomId/channels/:channelId`). */
export function getSingleChannel(
  roomId: string,
  channelId: string,
): Promise<{ channel: Channel }> {
  return api<{ channel: Channel }>(
    `/rooms/${encodeURIComponent(roomId)}/channels/${encodeURIComponent(channelId)}`,
  );
}
