import type { ICreateBooking } from "@/types";
import apiClient from "@/lib/apiClient";

export function createBooking(payload: ICreateBooking) {
  return apiClient("/bookings", {
    method: "POST",
    body: payload,
  });
}