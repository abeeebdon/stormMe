import type { Channel } from "../channels/channelType";

export type RoomIconName = "rocket" | "users" | "sparkles";

export type Room = {
  id: string;
  name: string;
  description: string;
  icon: RoomIconName;
  accent: string;
  avatars?: string;
  memberCount: number;
  lastActive: string;
  joined: boolean;
  channels: Channel[];
  adminEmails: string[];
  members: string[];
  inviteCode?: string;
};

/** Room as stored in Redux (channels live in a separate map, membership is per viewer). */
export type StoredRoom = Omit<Room, "channels" | "joined"> & {
  channelIds: string[];
};
