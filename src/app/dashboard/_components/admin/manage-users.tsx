"use client";

import type { MouseEvent } from "react";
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
import { useGetAllUsers, useUpdateUserStatus } from "@/hooks";
import { useUrlListState } from "@/hooks/use-url-list-state.hook";
import type { IUser, UserStatus } from "@/types";

const ManageUsers = () => {
  const { page, limit, updateQuery } = useUrlListState();
  const { data, isPending, isError, refetch } = useGetAllUsers({ page, limit });
  const {
    mutate: changeUserStatus,
    isPending: isUpdating,
    variables: updatingUser,
  } = useUpdateUserStatus();
  const users = data?.data ?? [];
  const totalPages = data?.meta.totalPages ?? 1;

  const handleStatusChange = (user: IUser) => {
    if (user.role === "ADMIN") return;

    const status: UserStatus =
      user.status === "ACTIVE" ? "BANNED" : "ACTIVE";
    changeUserStatus(
      { userId: user.id, status },
      {
        onSuccess: (result) => {
          toast.success(
            result.message ||
              (status === "BANNED"
                ? "User banned successfully."
                : "User activated successfully."),
          );
        },
        onError: (error) => {
          toast.error(error.message || "Could not update user status.");
        },
      },
    );
  };

  const goTo = (event: MouseEvent, target: number) => {
    event.preventDefault();
    if (target >= 1 && target <= totalPages) {
      updateQuery({ page: target });
    }
  };

  return (
    <section className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-manrope text-2xl font-bold sm:text-3xl">
          Manage users
        </h1>
        <p className="text-sm text-muted-foreground">
          Review accounts and manage access to KickSlot.
          {data && ` ${data.meta.total} users total.`}
        </p>
      </div>

      {isPending ? (
        <TableSkeleton columns={5} />
      ) : isError ? (
        <div className="rounded-xl border border-border p-10 text-center">
          <p className="mb-3">Could not load users.</p>
          <Button type="button" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-muted-foreground">No users found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table className="min-w-[48rem]">
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const nextStatus =
                  user.status === "ACTIVE" ? "BANNED" : "ACTIVE";

                return (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <span className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium">
                        {user.role.toLowerCase()}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                          user.status === "ACTIVE"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                            : "border-destructive/30 bg-destructive/10 text-destructive"
                        }`}
                      >
                        {user.status.toLowerCase()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {user.role === "ADMIN" ? (
                        <Button type="button" size="sm" variant="outline" disabled>
                          Admin protected
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          size="sm"
                          variant={
                            user.status === "ACTIVE" ? "destructive" : "default"
                          }
                          disabled={isUpdating}
                          aria-label={`${nextStatus === "BANNED" ? "Ban" : "Activate"} ${user.name}`}
                          onClick={() => handleStatusChange(user)}
                        >
                          {isUpdating && updatingUser?.userId === user.id && (
                            <LoaderCircle
                              aria-hidden="true"
                              className="size-4 animate-spin"
                            />
                          )}
                          {isUpdating && updatingUser?.userId === user.id
                            ? updatingUser?.status === "BANNED"
                              ? "Banning..."
                              : "Activating..."
                            : nextStatus === "BANNED"
                              ? "Ban user"
                              : "Activate"}
                        </Button>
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
                onClick={(event) => goTo(event, page - 1)}
              />
            </PaginationItem>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <PaginationItem key={number}>
                  <PaginationLink
                    href="#"
                    isActive={number === page}
                    onClick={(event) => goTo(event, number)}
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
                  page >= totalPages ? "pointer-events-none opacity-50" : ""
                }
                onClick={(event) => goTo(event, page + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
};

export default ManageUsers;