import { ChannelScreen } from "@/features/channels/components/channel-screen";

type RoomChannelPageProps = {
  params: Promise<{ roomId: string; channelId: string }>;
};

export default async function RoomChannelPage({
  params,
}: RoomChannelPageProps) {
  const { roomId, channelId } = await params;

  return <ChannelScreen roomId={roomId} channelId={channelId} />;
}
