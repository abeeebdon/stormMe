import RoomScreen from "@/features/rooms/components/room-screen";
import { Suspense } from "react";
type RoomLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ roomId: string }>;
};

export default async function RoomPage(props: RoomLayoutProps) {
  return (
    <Suspense fallback={<div>Loading room...</div>}>
      <RoomScreenLay {...props} />;
    </Suspense>
  );
}

type RoomPageProps = {
  params: Promise<{ roomId: string }>;
};
export async function RoomScreenLay({ params }: RoomPageProps) {
  const { roomId } = await params;
  return <RoomScreen roomId={roomId} />;
}
