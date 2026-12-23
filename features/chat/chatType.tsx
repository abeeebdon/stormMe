export type ChatMessage = {
  id: string;
  senderId: string;
  text: string;
  time: string;
};

export type Chat = {
  id: string;
  userId: string;
  online: boolean;
  time: string;
  unread: number;
  messages: ChatMessage[];
};
