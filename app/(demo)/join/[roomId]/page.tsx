import { JoinScreen } from "@/features/rooms/components/join-screen";

type JoinRoomPageProps = {
  params: Promise<{ roomId: string }>;
  searchParams: Promise<{ invite?: string | string[] }>;
};

export default async function JoinRoomPage({
  params,
  searchParams,
}: JoinRoomPageProps) {
  const { roomId } = await params;
  const { invite } = await searchParams;

  return (
    <JoinScreen
      roomId={roomId}
      invite={typeof invite === "string" ? invite : null}
    />
  );
}
