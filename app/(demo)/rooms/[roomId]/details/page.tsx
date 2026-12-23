import { RoomDetailsScreen } from "@/features/rooms/components/room-details-screen";

type RoomDetailsPageProps = {
  params: Promise<{ roomId: string }>;
};

export default async function RoomDetailsPage({
  params,
}: RoomDetailsPageProps) {
  const { roomId } = await params;

  return <RoomDetailsScreen roomId={roomId} />;
}
