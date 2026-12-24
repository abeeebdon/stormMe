import { api, ApiError, toActionResult } from "@/lib/api";
import type { Viewer } from "@/features/auth/role";
import type { Room } from "./roomType";
import type { CreateChannelValues, CreateRoomValues } from "./validation";

export type WorkspaceStats = {
  rooms: number;
  channels: number;
  unread: number;
};

export type WorkspaceResponse = {
  viewer: Viewer;
  rooms: Room[];
  discoverableRooms: Room[];
  stats: WorkspaceStats;
};

export type ActionResult = {
  error?: string;
  success?: string;
};

/** Fetches the signed-in user's rooms, discoverable rooms and stats. */
export async function fetchWorkspace(): Promise<WorkspaceResponse> {
  return api<WorkspaceResponse>("/workspace");
}

export async function createRoom(
  values: CreateRoomValues,
): Promise<ActionResult & { room?: Room }> {
  try {
    const room = await api<Room>("/rooms", {
      method: "POST",
      body: JSON.stringify(values),
    });
    return { room };
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message };
    }
    throw error;
  }
}

export async function addRoomMember(input: {
  roomId: string;
  name: string;
  email: string;
}): Promise<ActionResult> {
  return toActionResult(
    api(`/rooms/${input.roomId}/members`, {
      method: "POST",
      body: JSON.stringify({ name: input.name, email: input.email }),
    }),
  );
}

export async function promoteRoomAdmin(input: {
  roomId: string;
  email: string;
  name: string;
}): Promise<ActionResult> {
  return toActionResult(
    api(`/rooms/${input.roomId}/admins`, {
      method: "POST",
      body: JSON.stringify({ email: input.email, name: input.name }),
    }),
  );
}

export async function removeRoomMember(input: {
  roomId: string;
  email: string;
}): Promise<ActionResult> {
  return toActionResult(
    api(`/rooms/${input.roomId}/members/${encodeURIComponent(input.email)}`, {
      method: "DELETE",
    }),
  );
}

export async function createChannel(
  input: { roomId: string } & CreateChannelValues,
): Promise<ActionResult> {
  return toActionResult(
    api(`/rooms/${input.roomId}/channels`, {
      method: "POST",
      body: JSON.stringify({
        name: input.name,
        description: input.description,
      }),
    }),
  );
}

export async function joinRoom(roomId: string): Promise<ActionResult> {
  return toActionResult(
    api("/rooms/join", {
      method: "POST",
      body: JSON.stringify({ roomId }),
    }),
  );
}

export async function joinRoomByInvite(input: {
  roomId: string;
  inviteCode: string;
}): Promise<ActionResult> {
  return toActionResult(
    api("/rooms/join-invite", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  );
}

export async function fetchInvite(
  inviteCode: string,
): Promise<{ room: Room; inviteCode: string }> {
  return api<{ room: Room; inviteCode: string }>(
    `/invites/${encodeURIComponent(inviteCode)}`,
  );
}

export async function postQuestion(input: {
  roomId: string;
  channelId: string;
  text: string;
}): Promise<ActionResult> {
  return toActionResult(
    api(`/rooms/${input.roomId}/channels/${input.channelId}/questions`, {
      method: "POST",
      body: JSON.stringify({ text: input.text }),
    }),
  );
}

export async function postAnswer(input: {
  roomId: string;
  channelId: string;
  messageId: string;
  text: string;
}): Promise<ActionResult> {
  return toActionResult(
    api(
      `/rooms/${input.roomId}/channels/${input.channelId}/questions/${input.messageId}/answers`,
      { method: "POST", body: JSON.stringify({ text: input.text }) },
    ),
  );
}
