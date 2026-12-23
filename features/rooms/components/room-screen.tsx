"use client";

import { useGetRoom } from "@/features/rooms/hooks/useGetRooms";
import { RoomMissing } from "./room-missing";
import { RoomOverview } from "./room-overview";
import { ScreenLoading } from "./screen-loading";
import { useAppSelector } from "@/store/hooks";

const RoomScreen = ({ roomId }: { roomId: string }) => {
  const { data: room, isPending } = useGetRoom(roomId);
  console.log(room);
  const viewer = useAppSelector((state) => state.auth.viewer);

  if (isPending) {
    return <ScreenLoading label="Loading room…" />;
  }

  if (!room) {
    return <RoomMissing />;
  }

  return <RoomOverview room={room} viewer={viewer} />;
};
export default RoomScreen;
