import apiClient from "@/lib/apiClient";

export function makePayment(bookingId: string) {
    return apiClient("/payments/create", {
        method: "POST",
        body: { bookingId }
    })
}


