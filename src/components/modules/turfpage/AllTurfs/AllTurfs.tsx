"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useGetAllTurf } from "@/hooks";
import useDebounce from "@/hooks/debounce.hook";
import { useUrlListState } from "@/hooks/use-url-list-state.hook";
import type { TTurf } from "@/types";
import TurfSkeleton from "@/components/loading/skeleton/turf-skeleton";



const formatHour = (hour: number) =>
  `${hour % 12 || 12} ${hour % 24 < 12 ? "AM" : "PM"}`;

const gridClass = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

const AllTurfs = () => {
  const { searchTerm, sortOrder, page, limit, updateQuery } = useUrlListState();
  const debouncedSearch = useDebounce(searchTerm, 500);

  const { data, isPending, isError, refetch } = useGetAllTurf({
    searchTerm: debouncedSearch || undefined,
    sortOrder,
    page,
    limit,
  });

  const turfs = (data?.data ?? []) as TTurf[];
  const totalPages: number = data?.meta?.totalPages ?? 1;
  const total: number = data?.meta?.total ?? 0;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-manrope text-3xl font-extrabold sm:text-4xl">Find your turf</h1>
      <p className="mt-2 text-muted-foreground">
        {isPending ? "Looking for turfs..." : `${total} turfs available`}
      </p>

      {/* search and sort */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search turfs"
            value={searchTerm ?? ""}
            onChange={(e) => updateQuery({ searchTerm: e.target.value, page: 1 })}
            placeholder="Search by name, city or area"
            className="h-11 rounded-xl border-border bg-card pl-10"
          />
        </div>
        <select
          aria-label="Sort turfs"
          value={sortOrder}
          onChange={(e) =>
            updateQuery({ sortOrder: e.target.value as "asc" | "desc", page: 1 })
          }
          className="h-11 rounded-xl border border-border bg-card px-3 text-sm"
        >
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </div>

      <div className="mt-8">
        {isPending ? (
          <div className={gridClass}>
            {Array.from({ length: 6 }, (_, i) => (
              <TurfSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-border p-10 text-center">
            <p className="mb-4">Could not load turfs.</p>
            <Button onClick={() => refetch()}>Try again</Button>
          </div>
        ) : turfs.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No turfs matched. Try another name or area.
          </p>
        ) : (
          <ul className={gridClass}>
            {turfs.map((turf) => (
              <li
                key={turf.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary"
              >
                <div className="relative aspect-video overflow-hidden bg-muted">
                  {turf.imageUrl && (
                    <Image
                      src={turf.imageUrl}
                      alt={turf.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <p className="absolute bottom-3 right-3 rounded-lg bg-background/90 px-3 py-1 text-sm font-bold">
                    ৳{turf.pricePerHour.toLocaleString("en-US")}/hr
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-4">
                  <h2 className="truncate font-manrope text-lg font-bold">{turf.name}</h2>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin className="size-4" /> {turf.area}, {turf.city}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="size-4" />
                      {formatHour(turf.openHour)} to {formatHour(turf.closeHour)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {turf.sportTypes.map((sport) => (
                      <span key={sport} className="rounded-full bg-secondary px-3 py-1 text-xs capitalize">
                        {sport.toLowerCase()}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/all-turfs/${turf.id}`}
                    className="mt-auto rounded-xl bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    View slots
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-8">
          <PaginationContent className="flex-wrap justify-center">
            <PaginationItem>
              <PaginationPrevious
                href="#"
                aria-disabled={page <= 1}
                className={page <= 1 ? "pointer-events-none opacity-50" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  if (page > 1) updateQuery({ page: page - 1 });
                }}
              />
            </PaginationItem>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
              <PaginationItem key={number}>
                <PaginationLink
                  href="#"
                  isActive={number === page}
                  onClick={(e) => {
                    e.preventDefault();
                    updateQuery({ page: number });
                  }}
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
                onClick={(e) => {
                  e.preventDefault();
                  if (page < totalPages) updateQuery({ page: page + 1 });
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
};

export default AllTurfs;