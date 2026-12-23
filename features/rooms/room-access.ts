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

/** Rooms the viewer is already a member of (already scoped by the API). */
export function getUserRooms(data: WorkspaceData) {
  return data.rooms;
}

/** Rooms the viewer is not a member of (already scoped by the API). */
export function getDiscoverableRooms(data: WorkspaceData) {
  return data.discoverableRooms;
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
