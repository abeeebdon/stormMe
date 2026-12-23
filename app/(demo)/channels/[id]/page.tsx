import { LegacyChannelRedirect } from "@/features/channels/components/legacy-channel-redirect";

type LegacyChannelPageProps = {
  params: Promise<{ id: string }>;
};

export default async function LegacyChannelPage({
  params,
}: LegacyChannelPageProps) {
  const { id } = await params;

  return <LegacyChannelRedirect channelId={id} />;
}
