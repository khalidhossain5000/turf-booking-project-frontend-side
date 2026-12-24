"use client";

import { useDeleteTurf, useGetMyTurfs } from "@/hooks";
import { useUrlListState } from "@/hooks/use-url-list-state.hook";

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

import UpdateTurfModal from "@/components/modal/update-turf.modal";
import Swal from "sweetalert2";
import TableSkeleton from "@/components/loading/skeleton/table.skeleton";

type TTurf = {
  id: string;
  name: string;
  city: string;
  area: string;
  address: string;
  sportTypes: string[];
  pricePerHour: number;
  openHour: number;
  closeHour: number;
  isActive: boolean;
};

const formatHour = (hour: number) =>
  `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;

const ManageTurf = () => {
  const { page, limit, updateQuery } = useUrlListState();

  const { data, isPending, isError, refetch } = useGetMyTurfs({
    page,
    limit,
  });

  const { mutate, isPending: deleting } = useDeleteTurf();

  const turfs = (data?.data ?? []) as TTurf[];
  const totalPages: number = data?.meta?.totalPages ?? 1;

  const handleDelete = async (turfId: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      mutate(turfId, {
        onSuccess: async () => {
          await Swal.fire({
            title: "Deleted!",
            text: "Your turf has been deleted.",
            icon: "success",
          });

          refetch();
        },
        onError: (error) => {
          Swal.fire({
            title: "Failed!",
            text: error.message || "Could not delete the turf.",
            icon: "error",
          });
        },
      });
    }
  };

  const goTo = (e: React.MouseEvent, target: number) => {
    e.preventDefault();

    if (target >= 1 && target <= totalPages) {
      updateQuery({ page: target });
    }
  };

  return (
    <section className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-manrope text-2xl font-bold sm:text-3xl">
          Manage Turfs
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage and update your listed turfs.
        </p>
      </div>

      {isPending ? (
        <TableSkeleton columns={6} />
      ) : isError ? (
        <div className="rounded-xl border border-border p-10 text-center">
          <p className="mb-3">Could not load your turfs.</p>
          <Button onClick={() => refetch()}>Try again</Button>
        </div>
      ) : turfs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-muted-foreground">
            You haven&apos;t added any turfs yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table className="min-w-[900px]">
            <TableHeader>
              <TableRow>
                <TableHead>Turf Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Sports</TableHead>
                <TableHead>Price / Hour</TableHead>
                <TableHead>Opening Hours</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {turfs.map((turf) => (
                <TableRow key={turf.id}>
                  <TableCell>
                    <p className="font-medium">{turf.name}</p>
                    <p className="max-w-[200px] truncate text-xs text-muted-foreground">
                      {turf.address}
                    </p>
                  </TableCell>

                  <TableCell>
                    {turf.area}, {turf.city}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {turf.sportTypes.map((sport) => (
                        <span
                          key={sport}
                          className="rounded-full bg-muted px-2 py-1 text-xs"
                        >
                          {sport}
                        </span>
                      ))}
                    </div>
                  </TableCell>

                  <TableCell className="font-semibold">
                    ৳{turf.pricePerHour.toLocaleString("en-US")}
                  </TableCell>

                  <TableCell>
                    {formatHour(turf.openHour)} -{" "}
                    {formatHour(turf.closeHour)}
                  </TableCell>

                  <TableCell>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        turf.isActive
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "border-destructive/40 bg-destructive/10 text-destructive"
                      }`}
                    >
                      {turf.isActive ? "Active" : "Inactive"}
                    </span>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <UpdateTurfModal turfId={turf.id} />

                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={deleting}
                        onClick={() => handleDelete(turf.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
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
                className={
                  page <= 1 ? "pointer-events-none opacity-50" : ""
                }
                onClick={(e) => goTo(e, page - 1)}
              />
            </PaginationItem>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <PaginationItem key={number}>
                  <PaginationLink
                    href="#"
                    isActive={number === page}
                    onClick={(e) => goTo(e, number)}
                  >
                    {number}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}

            <PaginationItem>
              <PaginationNext
                href="#"
                aria-disabled={page >= totalPages}
                className={
                  page >= totalPages
                    ? "pointer-events-none opacity-50"
                    : ""
                }
                onClick={(e) => goTo(e, page + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
};

export default ManageTurf;