"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import type { Viewer } from "@/features/auth/role";
import { API_BASE_URL } from "@/lib/api";
import { invalidateQueries } from "@/lib/providers/react-query";
import { viewerSet } from "@/store/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import * as repository from "./repository";
import type { CreateChannelValues, CreateRoomValues } from "./validation";

export const workspaceQueryKey = ["workspace"] as const;
export const sessionQueryKey = ["session"] as const;
export const inviteQueryKey = (inviteCode: string) =>
  ["invite", inviteCode] as const;

type SessionResponse = { viewer: Viewer | null };

export function useViewer() {
  return useAppSelector((state) => state.auth.viewer);
}

export function useSessionQuery(initialViewer: Viewer | null) {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: sessionQueryKey,
    queryFn: async (): Promise<Viewer | null> => {
      const response = await fetch(`${API_BASE_URL}/session`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Could not load the session.");
      }

      const data = (await response.json()) as SessionResponse;
      return data.viewer;
    },
    initialData: initialViewer,
    staleTime: 60_000,
  });

  useEffect(() => {
    if (query?.data) {
      dispatch(viewerSet(query?.data));
    }
  }, [dispatch, query.data]);

  return query;
}

/** Fetches the signed-in user's workspace (rooms + discoverable rooms) from the API. */
export function useWorkspaceQuery() {
  return useQuery({
    queryKey: workspaceQueryKey,
    queryFn: () => repository.fetchWorkspace(),
  });
}

/** Validates an invite link and returns its room (for the join landing page). */
export function useInviteQuery(inviteCode: string | null) {
  return useQuery({
    queryKey: inviteQueryKey(inviteCode ?? ""),
    queryFn: () => repository.fetchInvite(inviteCode as string),
    enabled: typeof inviteCode === "string" && inviteCode.length > 0,
  });
}

export function useCreateRoomMutation() {
  return useMutation({
    mutationFn: (values: CreateRoomValues) => repository.createRoom(values),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}

export function useAddRoomMemberMutation() {
  return useMutation({
    mutationFn: (input: { roomId: string; name: string; email: string }) =>
      repository.addRoomMember(input),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}

export function useJoinRoomMutation() {
  return useMutation({
    mutationFn: (roomId: string) => repository.joinRoom(roomId),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}

export function useJoinRoomByInviteMutation() {
  return useMutation({
    mutationFn: (input: { roomId: string; inviteCode: string }) =>
      repository.joinRoomByInvite(input),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}

export function usePostQuestionMutation() {
  return useMutation({
    mutationFn: (input: { roomId: string; channelId: string; text: string }) =>
      repository.postQuestion(input),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}

export function usePostAnswerMutation() {
  return useMutation({
    mutationFn: (input: {
      roomId: string;
      channelId: string;
      messageId: string;
      text: string;
    }) => repository.postAnswer(input),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(["channel"]);
      }
    },
  });
}

export function useCreateChannelMutation() {
  return useMutation({
    mutationFn: (input: { roomId: string } & CreateChannelValues) =>
      repository.createChannel(input),
    onSuccess: () => {
      invalidateQueries(["room"]);
    },
  });
}

export function usePromoteRoomMemberMutation() {
  return useMutation({
    mutationFn: (input: { roomId: string; email: string; name: string }) =>
      repository.promoteRoomAdmin(input),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}

export function useRemoveRoomMemberMutation() {
  return useMutation({
    mutationFn: (input: { roomId: string; email: string }) =>
      repository.removeRoomMember(input),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidateQueries(workspaceQueryKey);
      }
    },
  });
}
