"use client";

import { useEffect } from "react";
import { RoomMissing } from "@/features/rooms/components/room-missing";
import { ScreenLoading } from "@/features/rooms/components/screen-loading";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { lastVisitedSet } from "@/store/ui-slice";
import { ChannelChat } from "./channel-chat";
import { useGetSingleChannel } from "../hooks/useChannels";
import { useGetRoom } from "@/features/rooms/hooks/useGetRooms";

type ChannelScreenProps = {
  roomId: string;
  channelId: string;
  messageId?: string | null;
};

export function ChannelScreen({
  roomId,
  channelId,
  messageId = null,
}: ChannelScreenProps) {
  const dispatch = useAppDispatch();
  const viewer = useAppSelector((state) => state.auth.viewer);
  const { data: room } = useGetRoom(roomId);

  const { data: channel, isPending } = useGetSingleChannel(roomId, channelId);
  const message = messageId
    ? channel?.messages.find((item) => item.id === messageId)
    : null;

  useEffect(() => {
    dispatch(lastVisitedSet({ roomId, channelId }));
  }, [channelId, dispatch, roomId]);

  if (!viewer || isPending) {
    return <ScreenLoading label="Loading channel…" />;
  }

  if (!channel) {
    return (
      <RoomMissing
        title="Channel not found"
        description="This channel does not exist, or you are not a member of this room yet."
      />
    );
  }

  if (messageId && !message) {
    return (
      <RoomMissing
        title="Question not found"
        description="This question is no longer in the channel feed."
      />
    );
  }

  return (
    <ChannelChat
      key={channel.id}
      roomId={roomId}
      channel={channel}
      canPostQuestions={room?.adminEmails.includes(viewer.email)}
      selectedMessageId={message?.id ?? null}
    />
  );
}
