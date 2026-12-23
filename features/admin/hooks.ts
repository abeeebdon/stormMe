"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, toActionResult } from "@/lib/api";
import type { Role } from "@/features/auth/role";
import { workspaceQueryKey } from "@/features/rooms/hooks";
import type { Room } from "@/features/rooms/roomType";

export type AdminOverview = {
  rooms: number;
  channels: number;
  questions: number;
  answers: number;
  accounts: number;
  superAdmins: number;
  roomAdmins: number;
  members: number;
};

export type AdminRoomSummary = {
  room: Room;
  channelCount: number;
  questionCount: number;
  answerCount: number;
};

export type AdminAccount = {
  email: string;
  role: Role;
  roomCount: number;
  roomAdminCount: number;
};

export type AdminQuestionItem = {
  id: string;
  text: string;
  authorEmail: string;
  time: string;
  roomId: string;
  roomName: string;
  channelId: string;
  channelName: string;
  answerCount: number;
};

export const adminOverviewQueryKey = ["admin", "overview"] as const;
export const adminRoomsQueryKey = ["admin", "rooms"] as const;
export const adminAccountsQueryKey = ["admin", "accounts"] as const;
export const adminQuestionsQueryKey = ["admin", "questions"] as const;

export function useAdminOverviewQuery() {
  return useQuery({
    queryKey: adminOverviewQueryKey,
    queryFn: () => api<AdminOverview>("/admin/overview"),
  });
}

export function useAdminRoomsQuery(query = "") {
  return useQuery({
    queryKey: [...adminRoomsQueryKey, query],
    queryFn: () =>
      api<{ rooms: AdminRoomSummary[] }>(
        `/admin/rooms${query ? `?q=${encodeURIComponent(query)}` : ""}`,
      ),
  });
}

export function useAdminAccountsQuery(query = "") {
  return useQuery({
    queryKey: [...adminAccountsQueryKey, query],
    queryFn: () =>
      api<{ accounts: AdminAccount[] }>(
        `/admin/accounts${query ? `?q=${encodeURIComponent(query)}` : ""}`,
      ),
  });
}

export function useAdminQuestionsQuery(limit = 6) {
  return useQuery({
    queryKey: [...adminQuestionsQueryKey, limit],
    queryFn: () =>
      api<{ questions: AdminQuestionItem[] }>(
        `/admin/questions?limit=${limit}`,
      ),
  });
}

function useInvalidateAdmin() {
  const queryClient = useQueryClient();

  return () => {
    void queryClient.invalidateQueries({ queryKey: adminAccountsQueryKey });
    void queryClient.invalidateQueries({ queryKey: adminOverviewQueryKey });
    void queryClient.invalidateQueries({ queryKey: adminRoomsQueryKey });
  };
}

export function useAssignUserRoleMutation() {
  const invalidate = useInvalidateAdmin();

  return useMutation({
    mutationFn: (input: { email: string; role: Role }) =>
      toActionResult(
        api(`/admin/accounts/${encodeURIComponent(input.email)}/role`, {
          method: "PATCH",
          body: JSON.stringify({ role: input.role }),
        }),
      ),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidate();
      }
    },
  });
}

export function useAddSuperAdminMutation() {
  const invalidate = useInvalidateAdmin();

  return useMutation({
    mutationFn: (input: { email: string }) =>
      toActionResult(
        api("/admin/super-admins", {
          method: "POST",
          body: JSON.stringify({ email: input.email }),
        }),
      ),
    onSuccess: (result) => {
      if (!result.error) {
        return invalidate();
      }
    },
  });
}

export function useDeleteRoomMutation() {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateAdmin();

  return useMutation({
    mutationFn: (roomId: string) =>
      toActionResult(
        api(`/admin/rooms/${encodeURIComponent(roomId)}`, {
          method: "DELETE",
        }),
      ),
    onSuccess: (result) => {
      if (!result.error) {
        void queryClient.invalidateQueries({ queryKey: workspaceQueryKey });
        return invalidate();
      }
    },
  });
}
