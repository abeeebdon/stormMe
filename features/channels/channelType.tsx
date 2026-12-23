export type ChannelIconName = "hash" | "palette" | "code" | "send" | "sparkles";

export type User = {
  id: string;
  name: string;
  initials: string;
  role: string;
  accent: string;
};

export type MessageReaction = {
  emoji: string;
  count: number;
};

export type MessageAttachment = {
  id: string;
  name: string;
  meta: string;
  label: string;
  previewTitle?: string;
};

export type ThreadReply = {
  id: string;
  authorId: string;
  time: string;
  text: string;
  attachments?: MessageAttachment[];
};

export type Message = {
  id: string;
  authorId: string;
  time: string;
  text: string;
  reactions?: MessageReaction[];
  attachments?: MessageAttachment[];
  replies?: ThreadReply[];
};

export type Channel = {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  favoriteCount: number;
  unread: number;
  icon: ChannelIconName;
  accent: string;
  messages: Message[];
};
