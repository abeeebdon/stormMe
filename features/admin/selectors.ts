import {
  DEMO_ADMIN_EMAIL,
  DEMO_MEMBER_EMAIL,
  DEMO_SUPER_ADMIN_EMAIL,
  resolveRole,
  type Role,
} from "@/features/auth/role";
import type { Channel } from "@/features/channels/channelType";
import type { StoredRoom } from "@/features/rooms/roomType";

export type AdminWorkspace = {
  rooms: StoredRoom[];
  channels: Record<string, Channel>;
  accountRoles: Record<string, Role>;
};

export type AdminAccount = {
  email: string;
  role: Role;
  roomCount: number;
  roomAdminCount: number;
};

function countAnswers(channel: Channel) {
  return channel.messages.reduce(
    (total, message) => total + (message.replies?.length ?? 0),
    0,
  );
}

/** Every account known to the workspace: room members, room admins, role overrides and demo accounts. */
export function getAdminAccounts(data: AdminWorkspace): AdminAccount[] {
  const emails = new Set<string>([
    DEMO_SUPER_ADMIN_EMAIL,
    DEMO_ADMIN_EMAIL,
    DEMO_MEMBER_EMAIL,
  ]);

  for (const room of data.rooms) {
    for (const email of room.members) {
      emails.add(email);
    }

    for (const email of room.adminEmails) {
      emails.add(email);
    }
  }

  for (const email of Object.keys(data.accountRoles)) {
    emails.add(email);
  }

  return [...emails]
    .map((email) => ({
      email,
      role: data.accountRoles[email] ?? resolveRole(email),
      roomCount: data.rooms.filter((room) => room.members.includes(email))
        .length,
      roomAdminCount: data.rooms.filter((room) =>
        room.adminEmails.includes(email),
      ).length,
    }))
    .sort((a, b) => a.email.localeCompare(b.email));
}

export type AdminRoomSummary = {
  room: StoredRoom;
  channelCount: number;
  questionCount: number;
  answerCount: number;
};

export function getAdminRooms(data: AdminWorkspace): AdminRoomSummary[] {
  return data.rooms.map((room) => {
    const channels = room.channelIds
      .map((channelId) => data.channels[channelId])
      .filter((channel): channel is Channel => Boolean(channel));

    return {
      room,
      channelCount: channels.length,
      questionCount: channels.reduce(
        (total, channel) => total + channel.messages.length,
        0,
      ),
      answerCount: channels.reduce(
        (total, channel) => total + countAnswers(channel),
        0,
      ),
    };
  });
}

export function getAdminOverview(data: AdminWorkspace) {
  const rooms = getAdminRooms(data);
  const accounts = getAdminAccounts(data);

  return {
    rooms: rooms.length,
    channels: rooms.reduce((total, item) => total + item.channelCount, 0),
    questions: rooms.reduce((total, item) => total + item.questionCount, 0),
    answers: rooms.reduce((total, item) => total + item.answerCount, 0),
    accounts: accounts.length,
    superAdmins: accounts.filter((account) => account.role === "superadmin")
      .length,
    roomAdmins: accounts.filter((account) => account.roomAdminCount > 0).length,
    members: accounts.filter((account) => account.role === "member").length,
  };
}

export type AdminQuestionItem = {
  id: string;
  text: string;
  authorEmail: string;
  time: string;
  roomId: string;
  roomName: string;
  channelId: string;
  channelName: string;
  answerCount: number;
};

export function getRecentQuestions(
  data: AdminWorkspace,
  limit = 6,
): AdminQuestionItem[] {
  const items: AdminQuestionItem[] = [];

  for (const room of data.rooms) {
    for (const channelId of room.channelIds) {
      const channel = data.channels[channelId];

      if (!channel) {
        continue;
      }

      for (const message of channel.messages) {
        items.push({
          id: message.id,
          text: message.text,
          authorEmail: message.authorId,
          time: message.time,
          roomId: room.id,
          roomName: room.name,
          channelId: channel.id,
          channelName: channel.name,
          answerCount: message.replies?.length ?? 0,
        });
      }
    }
  }

  return items.reverse().slice(0, limit);
}
