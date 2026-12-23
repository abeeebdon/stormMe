import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEMO_ADMIN_EMAIL, type Role } from "@/features/auth/role";
import type {
  Channel,
  Message,
  ThreadReply,
} from "@/features/channels/channelType";
import { seedRooms } from "@/features/rooms/data";
import type { StoredRoom } from "@/features/rooms/roomType";

export type WorkspaceState = {
  hydrated: boolean;
  rooms: StoredRoom[];
  channels: Record<string, Channel>;
  accountRoles: Record<string, Role>;
};

/** Deterministic so the initial state can be created during prerendering. */
function createSeedInviteCode(roomId: string) {
  let hash = 0;

  for (const char of roomId) {
    hash = (hash * 31 + char.charCodeAt(0)) % 2147483647;
  }

  return hash.toString(36).padStart(6, "0");
}

export function createInitialWorkspaceState(): WorkspaceState {
  const channels: Record<string, Channel> = {};

  const rooms: StoredRoom[] = seedRooms.map((room) => {
    const clonedChannels = structuredClone(room.channels);

    for (const channel of clonedChannels) {
      channels[channel.id] = channel;
    }

    return {
      id: room.id,
      name: room.name,
      description: room.description,
      icon: room.icon,
      accent: room.accent,
      memberCount: room.memberCount,
      lastActive: room.lastActive,
      adminEmails: [DEMO_ADMIN_EMAIL],
      inviteCode: createSeedInviteCode(room.id),
      members: [DEMO_ADMIN_EMAIL],
      channelIds: clonedChannels.map((channel) => channel.id),
    };
  });

  return { hydrated: false, rooms, channels, accountRoles: {} };
}

export const workspaceSlice = createSlice({
  name: "workspace",
  initialState: createInitialWorkspaceState(),
  reducers: {
    workspaceHydrated(state) {
      state.hydrated = true;
    },
    roomCreated(
      state,
      action: PayloadAction<{ room: StoredRoom; channel: Channel }>,
    ) {
      state.rooms.unshift(action.payload.room);
      state.channels[action.payload.channel.id] = action.payload.channel;
    },
    roomMemberAdded(
      state,
      action: PayloadAction<{ roomId: string; email: string }>,
    ) {
      const room = state.rooms.find(
        (item) => item.id === action.payload.roomId,
      );

      if (!room) {
        return;
      }

      const email = action.payload.email.trim().toLowerCase();

      if (room.members.includes(email)) {
        return;
      }

      room.members.push(email);
      room.memberCount = Math.max(room.memberCount, room.members.length);
    },
    roomAdminAdded(
      state,
      action: PayloadAction<{ roomId: string; email: string }>,
    ) {
      const room = state.rooms.find(
        (item) => item.id === action.payload.roomId,
      );

      if (!room) {
        return;
      }

      const email = action.payload.email.trim().toLowerCase();

      if (!room.members.includes(email) || room.adminEmails.includes(email)) {
        return;
      }

      room.adminEmails.push(email);
    },
    channelCreated(
      state,
      action: PayloadAction<{ roomId: string; channel: Channel }>,
    ) {
      const room = state.rooms.find(
        (item) => item.id === action.payload.roomId,
      );

      if (!room || room.channelIds.includes(action.payload.channel.id)) {
        return;
      }

      state.channels[action.payload.channel.id] = action.payload.channel;
      room.channelIds.push(action.payload.channel.id);
    },
    roomDeleted(state, action: PayloadAction<string>) {
      const room = state.rooms.find((item) => item.id === action.payload);

      if (!room) {
        return;
      }

      for (const channelId of room.channelIds) {
        delete state.channels[channelId];
      }

      state.rooms = state.rooms.filter((item) => item.id !== action.payload);
    },
    questionPosted(
      state,
      action: PayloadAction<{ channelId: string; message: Message }>,
    ) {
      state.channels[action.payload.channelId]?.messages.push(
        action.payload.message,
      );
    },
    answerPosted(
      state,
      action: PayloadAction<{
        channelId: string;
        messageId: string;
        answer: ThreadReply;
      }>,
    ) {
      const message = state.channels[action.payload.channelId]?.messages.find(
        (item) => item.id === action.payload.messageId,
      );

      if (!message) {
        return;
      }

      message.replies = [...(message.replies ?? []), action.payload.answer];
    },
    accountRoleAssigned(
      state,
      action: PayloadAction<{ email: string; role: Role }>,
    ) {
      state.accountRoles[action.payload.email.trim().toLowerCase()] =
        action.payload.role;
    },
  },
});

export const {
  workspaceHydrated,
  roomCreated,
  roomMemberAdded,
  roomAdminAdded,
  channelCreated,
  roomDeleted,
  questionPosted,
  answerPosted,
  accountRoleAssigned,
} = workspaceSlice.actions;
export const workspaceReducer = workspaceSlice.reducer;
