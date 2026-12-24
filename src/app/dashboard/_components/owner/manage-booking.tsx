"use client";

import Link from "next/link";
import { toast } from "sonner";
import { LoaderCircle } from "lucide-react";

import TableSkeleton from "@/components/loading/skeleton/table.skeleton";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useManageOwnerBookings,
  useUpdateStatus,
} from "@/hooks";
import { useUrlListState } from "@/hooks/use-url-list-state.hook";

type TBooking = {
  id: string;
  date: string;
  startHour: number;
  endHour: number;
  amount: number;
  status: string;
  turf: { name: string; area: string; city: string };
};

const formatHour = (hour: number) =>
  `${hour % 12 || 12} ${hour % 24 < 12 ? "AM" : "PM"}`;

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const ManageBookings = () => {
  const { page, limit, updateQuery } = useUrlListState();
  const { data, isPending, isError, refetch } = useManageOwnerBookings({ page, limit });
  const {
    mutate: markBookingComplete,
    isPending: completing,
    variables: completingBookingId,
  } = useUpdateStatus();

  const bookings = (data?.data ?? []) as TBooking[];
  const totalPages: number = data?.meta?.totalPages ?? 1;

  console.log(bookings, "bookings manage");

  const handleComplete = (bookingId: string) => {
    markBookingComplete(bookingId, {
      onSuccess: () => {
        toast.success("Booking marked as completed.");
      },
      onError: (error) => {
        toast.error(error.message || "Could not complete the booking.");
      },
    });
  };

  const goTo = (e: React.MouseEvent, target: number) => {
    e.preventDefault();
    if (target >= 1 && target <= totalPages) updateQuery({ page: target });
  };

  return (
    <section className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-manrope text-2xl font-bold sm:text-3xl">My bookings</h1>
        <p className="text-sm text-muted-foreground">Your slots and their payment status.</p>
      </div>

      {isPending ? (
        <TableSkeleton columns={6} />
      ) : isError ? (
        <div className="rounded-xl border border-border p-10 text-center">
          <p className="mb-3">Could not load your bookings.</p>
          <Button onClick={() => refetch()}>Try again</Button>
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="mb-3 text-muted-foreground">You have no bookings yet.</p>
          <Link href="/all-turfs" className="font-semibold text-primary">
            Find a turf
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table className="min-w-184">
            <TableHeader>
              <TableRow>
                <TableHead>Turf</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {bookings.map((booking) => {
                const isCompletingThis =
                  completing && completingBookingId === booking.id;

                return (
                  <TableRow key={booking.id}>
                    <TableCell>
                      <p className="font-medium">{booking.turf.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {booking.turf.area}, {booking.turf.city}
                      </p>
                    </TableCell>

                    <TableCell>{formatDate(booking.date)}</TableCell>

                    <TableCell>
                      {formatHour(booking.startHour)} to {formatHour(booking.endHour)}
                    </TableCell>

                    <TableCell className="font-semibold">
                      ৳{booking.amount.toLocaleString("en-US")}
                    </TableCell>

                    <TableCell>
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                          booking.status === "EXPIRED" ||
                          booking.status === "CANCELLED"
                            ? "border-destructive/40 bg-destructive/10 text-destructive"
                            : booking.status === "PENDING"
                              ? "border-border bg-muted text-muted-foreground"
                              : "border-primary/40 bg-primary/15 text-foreground"
                        }`}
                      >
                        {booking.status.toLowerCase()}
                      </span>
                    </TableCell>

                    <TableCell className="text-right">
                      {booking.status === "CONFIRMED" ? (
                        <Button
                          size="sm"
                          disabled={completing}
                          onClick={() => handleComplete(booking.id)}
                          className="cursor-pointer"
                        >
                          {isCompletingThis && (
                            <LoaderCircle
                              aria-hidden="true"
                              className="size-4 animate-spin"
                            />
                          )}
                          {isCompletingThis
                            ? "Completing..."
                            : "Mark as Completed"}
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Not Available
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent className="flex-wrap justify-center">
            <PaginationItem>
              <PaginationPrevious
                href="#"
                aria-disabled={page <= 1}
                className={page <= 1 ? "pointer-events-none opacity-50" : ""}
                onClick={(e) => goTo(e, page - 1)}
              />
            </PaginationItem>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
              <PaginationItem key={number}>
                <PaginationLink
                  href="#"
                  isActive={number === page}
                  onClick={(e) => goTo(e, number)}
                >
                  {number}
                </PaginationLink>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                href="#"
                aria-disabled={page >= totalPages}
                className={page >= totalPages ? "pointer-events-none opacity-50" : ""}
                onClick={(e) => goTo(e, page + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
};

export default ManageBookings;