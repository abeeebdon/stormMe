import { ChannelScreen } from "@/features/channels/components/channel-screen";

type RoomChannelMessagePageProps = {
  params: Promise<{ roomId: string; channelId: string; messageId: string }>;
};

export default async function RoomChannelMessagePage({
  params,
}: RoomChannelMessagePageProps) {
  const { roomId, channelId, messageId } = await params;

  return (
    <ChannelScreen
      roomId={roomId}
      channelId={channelId}
      messageId={messageId}
    />
  );
}
