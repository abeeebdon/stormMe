import type { Channel, User } from "./channelType";

const fallbackUser: User = {
  id: "unknown",
  name: "Unknown user",
  initials: "?",
  role: "Team member",
  accent: "from-swatch-lavender to-swatch-blue",
};

export const users: Record<string, User> = {
  maya: {
    id: "maya",
    name: "Maya Chen",
    initials: "MC",
    role: "Product manager",
    accent: "from-swatch-violet to-swatch-violet-deep",
  },
  leo: {
    id: "leo",
    name: "Leo Park",
    initials: "LP",
    role: "Design lead",
    accent: "from-swatch-coral to-swatch-crimson",
  },
  sara: {
    id: "sara",
    name: "Sara Ahmed",
    initials: "SA",
    role: "Marketing",
    accent: "from-swatch-azure to-swatch-violet-deep",
  },
  dev: {
    id: "dev",
    name: "Dev Patel",
    initials: "DP",
    role: "Engineering",
    accent: "from-swatch-azure to-swatch-navy",
  },
  nina: {
    id: "nina",
    name: "Nina Lopez",
    initials: "NL",
    role: "Customer success",
    accent: "from-swatch-green to-swatch-forest",
  },
  toby: {
    id: "toby",
    name: "Toby Davies",
    initials: "TD",
    role: "Content designer",
    accent: "from-swatch-violet-soft to-swatch-azure",
  },
  emily: {
    id: "emily",
    name: "Emily Anderson",
    initials: "EA",
    role: "Brand designer",
    accent: "from-swatch-azure to-swatch-violet",
  },
  sarah: {
    id: "sarah",
    name: "Sarah Parker",
    initials: "SP",
    role: "Product designer",
    accent: "from-swatch-green-deep to-swatch-blue",
  },
  matt: {
    id: "matt",
    name: "Matt Brewer",
    initials: "MB",
    role: "Brand operations",
    accent: "from-swatch-blue to-swatch-violet-deep",
  },
  jordan: {
    id: "jordan",
    name: "Jordan Davis",
    initials: "JD",
    role: "Product designer",
    accent: "from-swatch-azure to-swatch-violet",
  },
};

const emailAccents = [
  "from-swatch-violet to-swatch-violet-deep",
  "from-swatch-azure to-swatch-violet-deep",
  "from-swatch-coral to-swatch-crimson",
  "from-swatch-green to-swatch-forest",
  "from-swatch-azure to-swatch-violet",
];

const emailRoleLabels: Record<string, string> = {
  admin: "Room admin",
  member: "Room member",
};

function getUserFromEmail(email: string): User {
  const local = email.split("@")[0] ?? email;
  const parts = local.split(/[._-]+/).filter(Boolean);
  const name = parts.length
    ? parts.map((part) => part[0].toUpperCase() + part.slice(1)).join(" ")
    : email;
  const initials = (
    parts.length >= 2 ? parts[0][0] + parts[1][0] : local.slice(0, 2)
  ).toUpperCase();
  const hash = [...email].reduce(
    (total, char) => total + char.charCodeAt(0),
    0,
  );

  return {
    id: email,
    name,
    initials: initials || "?",
    role: emailRoleLabels[local] ?? "stormMe member",
    accent: emailAccents[hash % emailAccents.length],
  };
}

export function getUserById(userId: string) {
  const user = users[userId];

  if (user) {
    return user;
  }

  if (userId.includes("@")) {
    return getUserFromEmail(userId);
  }

  return fallbackUser;
}

export function getChannelPreview(channel: Channel) {
  const lastMessage = channel.messages[channel.messages.length - 1];

  if (!lastMessage) {
    return "No messages yet";
  }

  const author = getUserById(lastMessage.authorId);
  const firstName = author.name.split(" ")[0] ?? author.name;

  return `${firstName}: ${lastMessage.text}`;
}

export function getChannelTime(channel: Channel) {
  const lastMessage = channel.messages[channel.messages.length - 1];
  return lastMessage?.time ?? "";
}

export const channels: Channel[] = [
  {
    id: "general",
    name: "general",
    description: "Session recaps, decisions and daily team updates",
    memberCount: 86,
    favoriteCount: 8,
    unread: 3,
    icon: "hash",
    accent: "from-swatch-violet to-swatch-violet-deep",
    messages: [
      {
        id: "general-1",
        authorId: "maya",
        time: "09:05",
        text: "Morning team! Quick reminder: design review moved to 3 PM today.",
      },
      {
        id: "general-2",
        authorId: "leo",
        time: "09:12",
        text: "Thanks Maya. I'll bring the updated onboarding flow.",
      },
      {
        id: "general-3",
        authorId: "sara",
        time: "09:18",
        text: "I'll add the launch copy slides before lunch.",
      },
      {
        id: "general-4",
        authorId: "dev",
        time: "09:26",
        text: "Deploy preview for v2.4 is ready on staging.",
        reactions: [{ emoji: "👍", count: 4 }],
      },
      {
        id: "general-5",
        authorId: "nina",
        time: "09:34",
        text: "Support tickets are tagged and ready for triage.",
      },
      {
        id: "general-6",
        authorId: "toby",
        time: "09:41",
        text: "I can take the first pass on the FAQ updates.",
        replies: [
          {
            id: "general-6-r1",
            authorId: "sara",
            time: "09:44",
            text: "That would be a huge help — I'll send you the draft copy.",
          },
          {
            id: "general-6-r2",
            authorId: "toby",
            time: "09:46",
            text: "Perfect, I'll have it ready before the review.",
          },
        ],
      },
      {
        id: "general-7",
        authorId: "jordan",
        time: "09:52",
        text: "Great, I'll share the review agenda in a few minutes.",
      },
      {
        id: "general-8",
        authorId: "maya",
        time: "10:03",
        text: "Agenda is up! Focus is onboarding and launch messaging.",
      },
      {
        id: "general-9",
        authorId: "emily",
        time: "10:11",
        text: "Adding brand examples to the agenda doc.",
        replies: [
          {
            id: "general-9-r1",
            authorId: "leo",
            time: "10:13",
            text: "Thanks Emily — the before and after examples will help.",
          },
        ],
      },
      {
        id: "general-10",
        authorId: "leo",
        time: "10:18",
        text: "Perfect — I'll post the session recap right after the review.",
      },
    ],
  },
  {
    id: "design",
    name: "design",
    description: "Design critiques, sketches and open questions",
    memberCount: 103,
    favoriteCount: 1,
    unread: 12,
    icon: "palette",
    accent: "from-swatch-coral to-swatch-crimson",
    messages: [
      {
        id: "design-1",
        authorId: "emily",
        time: "15:21",
        text: "Hey team! I've uploaded the latest explorations for the new dashboard.",
        reactions: [{ emoji: "👀", count: 5 }],
      },
      {
        id: "design-2",
        authorId: "toby",
        time: "15:34",
        text: "The spacing on the cards feels much cleaner now.",
        reactions: [
          { emoji: "👀", count: 8 },
          { emoji: "✅", count: 3 },
        ],
      },
      {
        id: "design-3",
        authorId: "sarah",
        time: "15:39",
        text: "I also updated the empty states to match the new illustration style.",
      },
      {
        id: "design-4",
        authorId: "leo",
        time: "15:44",
        text: "Nice work Sarah. The tone feels much more consistent.",
      },
      {
        id: "design-5",
        authorId: "emily",
        time: "15:47",
        text: "Where can I find our latest set of brand guidelines?",
        replies: [
          {
            id: "design-5-r1",
            authorId: "matt",
            time: "15:49",
            text: "Here they are!",
            attachments: [
              {
                id: "brand-guidelines-pdf",
                name: "A1MarketingLtd-brand-guidelines.pdf",
                meta: "983 kB PDF",
                label: "PDF",
                previewTitle: "A1 Marketing Ltd. brand guidelines",
              },
            ],
          },
        ],
      },
      {
        id: "design-6",
        authorId: "matt",
        time: "15:53",
        text: "I pinned the usage notes to the channel bookmarks too.",
      },
      {
        id: "design-7",
        authorId: "toby",
        time: "15:58",
        text: "Can we try the indigo accent on the primary buttons?",
        reactions: [{ emoji: "💡", count: 2 }],
      },
      {
        id: "design-8",
        authorId: "sarah",
        time: "16:01",
        text: "I'll mock up two variants before the review.",
      },
      {
        id: "design-9",
        authorId: "leo",
        time: "16:08",
        text: "Let's also check contrast on the muted text.",
        replies: [
          {
            id: "design-9-r1",
            authorId: "sarah",
            time: "16:10",
            text: "Good catch — I'll bump it a step.",
          },
        ],
      },
      {
        id: "design-10",
        authorId: "emily",
        time: "16:15",
        text: "Awesome, let's review everything at 3 PM.",
        reactions: [{ emoji: "✅", count: 6 }],
      },
    ],
  },
  {
    id: "engineering",
    name: "engineering",
    description: "Builds, releases and technical follow-ups",
    memberCount: 48,
    favoriteCount: 5,
    unread: 0,
    icon: "code",
    accent: "from-swatch-azure to-swatch-navy",
    messages: [
      {
        id: "engineering-1",
        authorId: "dev",
        time: "09:10",
        text: "Production deployment for v2.4.0 finished successfully.",
      },
      {
        id: "engineering-2",
        authorId: "leo",
        time: "09:15",
        text: "Nice! Any issues during rollout?",
      },
      {
        id: "engineering-3",
        authorId: "dev",
        time: "09:17",
        text: "Zero errors. Latency is steady at 120 ms.",
        reactions: [{ emoji: "✅", count: 4 }],
      },
      {
        id: "engineering-4",
        authorId: "nina",
        time: "09:24",
        text: "Support is seeing a few login questions — anything changed?",
      },
      {
        id: "engineering-5",
        authorId: "dev",
        time: "09:27",
        text: "Session cookies were refreshed. A hard refresh should fix it.",
        replies: [
          {
            id: "engineering-5-r1",
            authorId: "nina",
            time: "09:30",
            text: "Confirmed — that fixed it for everyone who wrote in.",
          },
        ],
      },
      {
        id: "engineering-6",
        authorId: "maya",
        time: "09:35",
        text: "Can we add a note to the release changelog?",
      },
      {
        id: "engineering-7",
        authorId: "dev",
        time: "09:38",
        text: "Already added, with the new API limits.",
        reactions: [{ emoji: "👍", count: 3 }],
      },
      {
        id: "engineering-8",
        authorId: "toby",
        time: "09:44",
        text: "The staging build is green too.",
      },
      {
        id: "engineering-9",
        authorId: "matt",
        time: "09:52",
        text: "I'll update the docs screenshots this afternoon.",
        replies: [
          {
            id: "engineering-9-r1",
            authorId: "dev",
            time: "09:54",
            text: "Thanks Matt — ping me if you need a fresh staging link.",
          },
        ],
      },
      {
        id: "engineering-10",
        authorId: "dev",
        time: "10:01",
        text: "Monitoring is clean. I'll keep an eye on alerts for the next hour.",
      },
    ],
  },
  {
    id: "product-launch",
    name: "product-launch",
    description: "Launch brainstorm, copy and go-to-market updates",
    memberCount: 27,
    favoriteCount: 2,
    unread: 5,
    icon: "send",
    accent: "from-swatch-azure to-swatch-violet-deep",
    messages: [
      {
        id: "product-launch-1",
        authorId: "sara",
        time: "11:02",
        text: "Landing page copy is ready for review.",
      },
      {
        id: "product-launch-2",
        authorId: "maya",
        time: "11:08",
        text: "Reading through it now — the headline is strong.",
      },
      {
        id: "product-launch-3",
        authorId: "leo",
        time: "11:14",
        text: "The hero illustration works well with the new copy.",
      },
      {
        id: "product-launch-4",
        authorId: "emily",
        time: "11:19",
        text: "Could we tighten the feature section by one line?",
        replies: [
          {
            id: "product-launch-4-r1",
            authorId: "sara",
            time: "11:22",
            text: "Done — updated in the doc.",
          },
        ],
      },
      {
        id: "product-launch-5",
        authorId: "jordan",
        time: "11:26",
        text: "I'll export the hero at 2x for the launch page.",
      },
      {
        id: "product-launch-6",
        authorId: "dev",
        time: "11:33",
        text: "Tracking events are wired up on staging.",
      },
      {
        id: "product-launch-7",
        authorId: "nina",
        time: "11:40",
        text: "I drafted the launch-day support macros.",
      },
      {
        id: "product-launch-8",
        authorId: "sara",
        time: "11:47",
        text: "Amazing. I'll link them in the launch checklist.",
        reactions: [{ emoji: "🎉", count: 2 }],
      },
      {
        id: "product-launch-9",
        authorId: "maya",
        time: "11:53",
        text: "Let's lock the final copy by 4 PM today.",
      },
      {
        id: "product-launch-10",
        authorId: "sara",
        time: "12:05",
        text: "Locked! Sharing the final version now.",
      },
    ],
  },
  {
    id: "random",
    name: "random",
    description: "Side sparks, coffee runs, and everything in between",
    memberCount: 76,
    favoriteCount: 3,
    unread: 24,
    icon: "sparkles",
    accent: "from-swatch-green to-swatch-forest",
    messages: [
      {
        id: "random-1",
        authorId: "nina",
        time: "08:45",
        text: "Good morning! The coffee machine on floor 3 is fixed.",
      },
      {
        id: "random-2",
        authorId: "toby",
        time: "08:50",
        text: "Best news all week.",
        reactions: [{ emoji: "😂", count: 4 }],
      },
      {
        id: "random-3",
        authorId: "sarah",
        time: "08:58",
        text: "Adding a coffee run to my calendar.",
      },
      {
        id: "random-4",
        authorId: "dev",
        time: "09:04",
        text: "Anyone up for a walk around noon?",
      },
      {
        id: "random-5",
        authorId: "leo",
        time: "09:11",
        text: "I'm in if we grab lunch after.",
      },
      {
        id: "random-6",
        authorId: "emily",
        time: "09:18",
        text: "Count me in too.",
      },
      {
        id: "random-7",
        authorId: "maya",
        time: "09:23",
        text: "Can someone share the playlist from yesterday?",
        replies: [
          {
            id: "random-7-r1",
            authorId: "toby",
            time: "09:26",
            text: "Here you go — office mix vol. 4.",
          },
        ],
      },
      {
        id: "random-8",
        authorId: "matt",
        time: "09:31",
        text: "I'll bring the portable speaker.",
      },
      {
        id: "random-9",
        authorId: "nina",
        time: "09:40",
        text: "Let's meet in the lobby at 12:15.",
        reactions: [{ emoji: "✅", count: 5 }],
      },
      {
        id: "random-10",
        authorId: "dev",
        time: "09:45",
        text: "See you there!",
      },
    ],
  },
  {
    id: "research",
    name: "research",
    description: "User interviews, market signals and open questions",
    memberCount: 34,
    favoriteCount: 1,
    unread: 0,
    icon: "hash",
    accent: "from-swatch-violet to-swatch-violet-deep",
    messages: [
      {
        id: "research-1",
        authorId: "emily",
        time: "10:10",
        text: "Dropped the notes from Tuesday's interviews into one doc.",
      },
      {
        id: "research-2",
        authorId: "leo",
        time: "10:18",
        text: "Three people said they forget the best ideas once a session ends. That's our wedge.",
      },
    ],
  },
  {
    id: "brainstorm-101",
    name: "brainstorm-101",
    description: "New here? Warm up with quick idea prompts and intros",
    memberCount: 58,
    favoriteCount: 2,
    unread: 0,
    icon: "sparkles",
    accent: "from-swatch-azure to-swatch-violet-deep",
    messages: [
      {
        id: "brainstorm-101-1",
        authorId: "nina",
        time: "09:00",
        text: "Welcome! Drop a one-line intro and the last idea you had.",
      },
      {
        id: "brainstorm-101-2",
        authorId: "toby",
        time: "09:07",
        text: "Toby — I keep losing ideas that show up mid-huddle.",
      },
    ],
  },
];
