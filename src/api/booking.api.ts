import type { ICreateBooking } from "@/types";
import type { IBookingPaginationParams } from "@/types/interface";
import apiClient from "@/lib/apiClient";

export function createBooking(payload: ICreateBooking) {
  return apiClient("/bookings", {
    method: "POST",
    body: payload,
  });
}





export function myBookings({
  page = 1,
  limit = 10,
}: IBookingPaginationParams = {}) {
  return apiClient("/bookings/my-bookings", {
    query: { page, limit },
  });
}


export function manageOwnerBookings({
  page = 1,
  limit = 10,
}: IBookingPaginationParams = {}) {
  return apiClient("/bookings/owner-bookings", {
    query: { page, limit },
  });
}



export function updateStatus(bookingId: string) {
  return apiClient(`/bookings/${bookingId}/complete`, {
    method: "PATCH",
  });
}