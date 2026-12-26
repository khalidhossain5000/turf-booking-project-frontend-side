"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import TurfSkeleton from "@/components/loading/skeleton/turf-skeleton";
import TurfCard from "@/components/modules/turfpage/TurfCard";
import { Button } from "@/components/ui/button";
import { useGetAllTurf } from "@/hooks";
import type { TTurf } from "@/types";

type TFeaturedTurf = TTurf & {
  bookings: { status: string }[];
};

const gridClass = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

export default function FeaturedTurfs() {
  const { data, isPending, isError, refetch } = useGetAllTurf({
    page: 1,
    limit: 3,
    sortOrder: "desc",
  });
  const turfs = (data?.data ?? []) as TFeaturedTurf[];

  return (
    <section
      aria-labelledby="featured-turfs-heading"
      aria-busy={isPending}
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Find your next game
          </p>
          <h2
            id="featured-turfs-heading"
            className="mt-2 font-manrope text-3xl font-extrabold sm:text-4xl"
          >
            Popular turfs
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Explore great places to play and see confirmed bookings.
          </p>
        </div>
        <Link
          href="/all-turfs"
          className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          View all turfs
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>

      {isPending ? (
        <ul className={gridClass} aria-label="Loading featured turfs">
          {Array.from({ length: 3 }, (_, index) => (
            <li key={index}>
              <TurfSkeleton />
            </li>
          ))}
        </ul>
      ) : isError ? (
        <div className="rounded-2xl border border-border p-8 text-center">
          <p className="mb-4 text-sm text-muted-foreground">
            Could not load featured turfs.
          </p>
          <Button type="button" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : turfs.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          No turfs are available right now.
        </p>
      ) : (
        <ul className={gridClass}>
          {turfs.map((turf) => {
            const confirmedBookings = turf.bookings.filter(
              (booking) => booking.status === "CONFIRMED",
            ).length;

            return (
              <TurfCard
                key={turf.id}
                turf={turf}
                bookingCount={confirmedBookings}
              />
            );
          })}
        </ul>
      )}
    </section>
  );
}
