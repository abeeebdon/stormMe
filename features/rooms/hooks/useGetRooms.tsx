import { useQuery } from "@tanstack/react-query";
import {
  getAllDiscoverableRooms,
  getAllRooms,
  getMyRooms,
  getRoomsDetails,
} from "../api/roomManagement";

export const useGetAllRooms = () => {
  return useQuery({
    queryKey: ["rooms"],
    queryFn: () => getAllRooms(),
  });
};

export const useGetAllDiscoverableRooms = (query?: string) => {
  return useQuery({
    queryKey: ["rooms", query],
    queryFn: () => getAllDiscoverableRooms(query),
  });
};

export const useGetMyRooms = () => {
  return useQuery({
    queryKey: ["my-rooms"],
    queryFn: () => getMyRooms(),
  });
};

export const useGetRoom = (roomId: string) => {
  return useQuery({
    queryKey: ["room", roomId],
    queryFn: () => getRoomsDetails(roomId),
    enabled: Boolean(roomId),
    select: (data) => data.room,
  });
};
