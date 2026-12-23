import { useQuery } from "@tanstack/react-query";
import { getSingleChannel } from "../api/channels";

export const channelQueryKey = (roomId: string, channelId: string) =>
  ["channel", roomId, channelId] as const;

/** Fetches a single channel (with its questions & answers) by room and channel id. */
export function useGetSingleChannel(roomId: string, channelId: string) {
  return useQuery({
    queryKey: channelQueryKey(roomId, channelId),
    queryFn: () => getSingleChannel(roomId, channelId),
    enabled: Boolean(roomId) && Boolean(channelId),
    select: (data) => data.channel,
  });
}
