import type { Viewer } from "../auth/role";
import type { Room } from "./roomType";

export type WorkspaceData = {
  rooms: Room[];
  discoverableRooms: Room[];
};

/** Super admins can open any room, even ones they are not a member of. */
export function canOpenRoom(room: Room, viewer: Viewer) {
  return room.joined || viewer.role === "superadmin";
}

function allRooms(data: WorkspaceData) {
  return [...data.rooms, ...data.discoverableRooms];
}



export function getRoomFor(data: WorkspaceData, roomId: string) {
  return allRooms(data).find((room) => room.id === roomId);
}

export function findStoredRoomByChannelId(
  data: WorkspaceData,
  channelId: string,
) {
  return allRooms(data).find((room) =>
    room.channels.some((channel) => channel.id === channelId),
  );
}
