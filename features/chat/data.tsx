import type { Chat } from "./chatType";

export const chats: Chat[] = [
  {
    id: "maya-chen",
    userId: "maya",
    online: true,
    time: "2:18 PM",
    unread: 2,
    messages: [
      {
        id: "maya-chen-1",
        senderId: "maya",
        time: "1:54 PM",
        text: "Hey! Do you have a minute to look at the onboarding flow?",
      },
      {
        id: "maya-chen-2",
        senderId: "jordan",
        time: "1:58 PM",
        text: "Sure — I'm opening it now.",
      },
      {
        id: "maya-chen-3",
        senderId: "maya",
        time: "2:06 PM",
        text: "I updated the welcome step and shortened the checklist.",
      },
      {
        id: "maya-chen-4",
        senderId: "jordan",
        time: "2:10 PM",
        text: "The new step feels much clearer.",
      },
      {
        id: "maya-chen-5",
        senderId: "maya",
        time: "2:18 PM",
        text: "Can you review the updated onboarding flow?",
      },
    ],
  },
  {
    id: "leo-park",
    userId: "leo",
    online: true,
    time: "1:45 PM",
    unread: 0,
    messages: [
      {
        id: "leo-park-1",
        senderId: "jordan",
        time: "1:38 PM",
        text: "I pushed the latest prototype update.",
      },
      {
        id: "leo-park-2",
        senderId: "leo",
        time: "1:42 PM",
        text: "Just reviewed it — the interaction details are spot on.",
      },
      {
        id: "leo-park-3",
        senderId: "leo",
        time: "1:45 PM",
        text: "The prototype looks great!",
      },
    ],
  },
  {
    id: "sara-ahmed",
    userId: "sara",
    online: false,
    time: "4:20 PM",
    unread: 4,
    messages: [
      {
        id: "sara-ahmed-1",
        senderId: "sara",
        time: "4:02 PM",
        text: "Working on the launch page today.",
      },
      {
        id: "sara-ahmed-2",
        senderId: "jordan",
        time: "4:10 PM",
        text: "Let me know when the copy is ready.",
      },
      {
        id: "sara-ahmed-3",
        senderId: "sara",
        time: "4:20 PM",
        text: "Landing page copy is ready.",
      },
    ],
  },
  {
    id: "dev-patel",
    userId: "dev",
    online: false,
    time: "12:05 PM",
    unread: 0,
    messages: [
      {
        id: "dev-patel-1",
        senderId: "dev",
        time: "11:40 AM",
        text: "Starting the production deployment now.",
      },
      {
        id: "dev-patel-2",
        senderId: "jordan",
        time: "11:45 AM",
        text: "Sounds good — let me know how it goes.",
      },
      {
        id: "dev-patel-3",
        senderId: "dev",
        time: "12:05 PM",
        text: "Deployment finished successfully.",
      },
    ],
  },
];

export function getChatById(id: string) {
  return chats.find((chat) => chat.id === id);
}

export function getChatPreview(chat: Chat) {
  const lastMessage = chat.messages[chat.messages.length - 1];
  return lastMessage?.text ?? "No messages yet";
}
