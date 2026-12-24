import { createBooking } from "@/api";
import { useMutation } from "@tanstack/react-query";

export function useCreateBooking() {
  return useMutation({
    mutationFn: createBooking,
  });
}