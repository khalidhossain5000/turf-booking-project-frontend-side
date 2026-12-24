import { createBooking, manageOwnerBookings, myBookings, updateStatus } from "@/api";
import type { IBookingPaginationParams } from "@/types/interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCreateBooking() {
  return useMutation({
    mutationFn: createBooking,
  });
}


export function useMyBookings({
  page = 1,
  limit = 10,
}: IBookingPaginationParams = {}) {
  const pagination = { page, limit };

  return useQuery({
    queryKey: ["my-bookings", pagination],
    queryFn: () => myBookings(pagination),
  });
}

export function useManageOwnerBookings({
  page = 1,
  limit = 10,
}: IBookingPaginationParams = {}) {
  const pagination = { page, limit };

  return useQuery({
    queryKey: ["owner-bookings", pagination],
    queryFn: () => manageOwnerBookings(pagination),
  });
}

export function useUpdateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["owner-bookings"] });
    },
  });
}