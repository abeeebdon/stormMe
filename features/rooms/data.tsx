import type { Channel } from "../channels/channelType";
import { channels } from "../channels/data";
import type { Room } from "./roomType";

/** Seed room shape before the store adds membership + invite fields. */
export type SeedRoom = Omit<
  Room,
  "adminEmails" | "members" | "inviteCode" | "joined"
>;

const channelMap = new Map(channels.map((channel) => [channel.id, channel]));

function getChannels(ids: string[]) {
  return ids.flatMap((id) => {
    const channel = channelMap.get(id);
    return channel ? [channel] : [];
  });
}

export const seedRooms: SeedRoom[] = [
  {
    id: "launch-lab",
    name: "Launch Lab",
    description:
      "Brainstorming the next big launch — positioning, copy and design.",
    icon: "rocket",
    accent: "from-swatch-violet to-swatch-azure",
    memberCount: 24,
    lastActive: "5 min ago",
    channels: getChannels(["product-launch", "design"]),
  },
  {
    id: "core-team",
    name: "Core Team",
    description: "Company updates, platform work and everyday coordination.",
    icon: "users",
    accent: "from-swatch-coral to-swatch-crimson",
    memberCount: 86,
    lastActive: "12 min ago",
    channels: getChannels(["general", "engineering"]),
  },
  {
    id: "side-sparks",
    name: "Side Sparks",
    description:
      "Half-formed ideas, watercooler chats and everything in between.",
    icon: "sparkles",
    accent: "from-swatch-azure to-swatch-violet-deep",
    memberCount: 42,
    lastActive: "1 hr ago",
    channels: getChannels(["random"]),
  },
  {
    id: "research-guild",
    name: "Research Guild",
    description:
      "Where interviews, behaviour and market signals turn into ideas.",
    icon: "sparkles",
    accent: "from-swatch-violet-soft to-swatch-violet-deep",
    memberCount: 34,
    lastActive: "22 min ago",
    channels: getChannels(["research"]),
  },
  {
    id: "fresh-start",
    name: "Fresh Start",
    description:
      "First time in stormMe? Warm up here with quick idea prompts and intros.",
    icon: "users",
    accent: "from-swatch-azure to-swatch-violet",
    memberCount: 58,
    lastActive: "1 hr ago",
    channels: getChannels(["brainstorm-101"]),
  },
];

export function getRoomUnread(room: { channels: Channel[] }) {
  return room.channels.reduce((total, channel) => total + channel.unread, 0);
}
