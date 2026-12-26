import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Clock, MapPin } from "lucide-react";

import type { TTurf } from "@/types";

type TurfCardProps = {
  turf: TTurf;
  bookingCount?: number;
};

const formatHour = (hour: number) =>
  `${hour % 12 || 12} ${hour % 24 < 12 ? "AM" : "PM"}`;

export default function TurfCard({ turf, bookingCount }: TurfCardProps) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary">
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
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {turf.area}, {turf.city}
          </p>
          <p className="flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4 shrink-0" />
            {formatHour(turf.openHour)} to {formatHour(turf.closeHour)}
          </p>
          {bookingCount !== undefined && (
            <p className="flex items-center gap-2">
              <CalendarCheck
                aria-hidden="true"
                className="size-4 shrink-0"
              />
              {bookingCount.toLocaleString("en-US")} confirmed{" "}
              {bookingCount === 1 ? "booking" : "bookings"}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {turf.sportTypes.map((sport) => (
            <span
              key={sport}
              className="rounded-full bg-secondary px-3 py-1 text-xs capitalize"
            >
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
  );
}
