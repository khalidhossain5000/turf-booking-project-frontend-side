"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Clock, LoaderCircle, MapPin, Timer } from "lucide-react";
import { toast } from "sonner";

import TurfDetailsSkeleton from "@/components/loading/skeleton/turf-details-skeleton";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import { useCreateBooking, useGetTurfDetails, useGetTurfSlots, useMakePayment } from "@/hooks";
import type { TTurf } from "@/types";

interface IProps {
  id: string;
}

type TSlot = {
  startHour: number;
  endHour: number;
  price: number;
  isAvailable: boolean;
};

type TBooking = {
  id: string;
  date: string;
  startHour: number;
  endHour: number;
  amount: number;
  expiresAt: string;
};

const formatHour = (hour: number) =>
  `${hour % 12 || 12} ${hour % 24 < 12 ? "AM" : "PM"}`;

const formatSlot = (start: number, end: number) => {
  const [startTime, startPeriod] = formatHour(start).split(" ");
  const endLabel = formatHour(end);

  return endLabel.endsWith(startPeriod)
    ? `${startTime}–${endLabel}`
    : `${startTime} ${startPeriod}–${endLabel}`;
};

const TurfDetails = ({ id }: IProps) => {
  const [date, setDate] = useState(() => new Date());
  const [range, setRange] = useState<{ start: number; end: number } | null>(null);
  const [booking, setBooking] = useState<TBooking | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const dateText = date.toLocaleDateString("en-CA");

  const { data, isPending, isError } = useGetTurfDetails(id);
  const { mutate, isPending: bookingCreating } = useCreateBooking();
  const {mutate:makePayment,isPending:paymentPending} = useMakePayment()
  const {
    data: slotData,
    isPending: slotsLoading,
    isError: slotError,
    refetch: refetchSlots,
  } = useGetTurfSlots(id, dateText);

  // Tick every second while a booking is waiting for payment
  useEffect(() => {
    if (!booking) return;

    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);

      if (current >= Date.parse(booking.expiresAt)) {
        setBooking(null);
        refetchSlots();
        toast.error("Payment time expired. Please book again.");
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [booking, refetchSlots]);

  if (isPending) return <TurfDetailsSkeleton />;

  const turf = data?.data as (TTurf & { description?: string; address: string }) | undefined;

  if (isError || !turf) {
    return <p className="p-10 text-center">Could not load this turf.</p>;
  }

  const slots = (slotData?.data ?? []) as TSlot[];

  const secondsLeft = booking
    ? Math.max(0, Math.ceil((Date.parse(booking.expiresAt) - now) / 1000))
    : 0;
  const countdown = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;

  // Selected hours must stay next to each other
  const toggleSlot = ({ startHour, endHour }: TSlot) => {
    setRange((prev) => {
      if (!prev) return { start: startHour, end: endHour };
      if (startHour === prev.end) return { ...prev, end: endHour };
      if (endHour === prev.start) return { ...prev, start: startHour };

      const isOnlyOne = prev.end - prev.start === 1;
      if (startHour === prev.start) return isOnlyOne ? null : { ...prev, start: endHour };
      if (endHour === prev.end) return { ...prev, end: startHour };

      return { start: startHour, end: endHour };
    });
  };

  const isSelected = (hour: number) =>
    range !== null && hour >= range.start && hour < range.end;

  // Hours held by the current user's unpaid booking
  const isHeld = (hour: number) =>
    booking !== null &&
    booking.date.startsWith(dateText) &&
    hour >= booking.startHour &&
    hour < booking.endHour;

  const total = slots
    .filter((slot) => isSelected(slot.startHour))
    .reduce((sum, slot) => sum + slot.price, 0);

  const handleBook = () => {
    if (!range) return;

    mutate(
      { turfId: id, date: dateText, startHour: range.start, endHour: range.end },
      {
        onSuccess: (res) => {
          setNow(Date.now());
          setBooking(res.data as TBooking);
          setRange(null);
          refetchSlots();
          toast.success(res.message || "Slot is booked");
        },
        onError: (err) => {
          const message =
            (err as { data?: { message?: string } }).data?.message || err.message;
          refetchSlots();
          toast.error(message || "Booking failed");
        },
      },
    );
  };

  const handlePay = () => {
     if(booking && !paymentPending){
        makePayment(booking.id,
      {
        onSuccess: (res) => {
          const paymentGatewayUrl = res.data?.paymentGatewayUrl;

          if (typeof paymentGatewayUrl !== "string" || !paymentGatewayUrl) {
            toast.error("Could not retrieve the payment link. Please try again.");
            return;
          }

          toast.success("Payment is created. Redirecting to checkout...");
          window.location.assign(paymentGatewayUrl);
        },
        onError: (err) => {
          const message =
            (err as { data?: { message?: string } }).data?.message || err.message;
          refetchSlots();
          toast.error(message || "Booking failed");
        },
      },
    );
     }
    
  };

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
          {turf.imageUrl && (
            <Image
              src={turf.imageUrl}
              alt={turf.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          )}
        </div>
        <h1 className="mt-5 font-manrope text-3xl font-extrabold sm:text-4xl">{turf.name}</h1>
        <div className="mt-3 space-y-2 text-muted-foreground">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" /> {turf.address}
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 shrink-0" />
            {formatHour(turf.openHour)} to {formatHour(turf.closeHour)}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {turf.sportTypes.map((sport) => (
            <span key={sport} className="rounded-full bg-secondary px-3 py-1 text-sm capitalize">
              {sport.toLowerCase()}
            </span>
          ))}
        </div>
        {turf.description && <p className="mt-5 leading-7">{turf.description}</p>}
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-manrope text-xl font-bold">Book a slot</h2>
          <p className="font-bold">৳{turf.pricePerHour.toLocaleString("en-US")}/hr</p>
        </div>

        <div className="flex justify-center">
          <Calendar
            mode="single"
            required
            selected={date}
            onSelect={(value) => {
              setDate(value);
              setRange(null);
            }}
            disabled={{ before: new Date() }}
            className="rounded-xl border border-border"
          />
        </div>

        <div className="mt-5">
          {slotsLoading ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {Array.from({ length: 9 }, (_, i) => (
                <Skeleton key={i} className="h-11 rounded-xl" />
              ))}
            </div>
          ) : slotError ? (
            <p className="text-center text-destructive">Could not load slots.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {slots.map((slot) => {
                const active = isSelected(slot.startHour) || isHeld(slot.startHour);

                return (
                  <Button
                    key={slot.startHour}
                    type="button"
                    variant={active ? "default" : "outline"}
                    aria-pressed={active}
                    disabled={!slot.isAvailable || booking !== null}
                    onClick={() => toggleSlot(slot)}
                    className={`h-11 cursor-pointer rounded-xl ${!slot.isAvailable && !active ? "line-through" : ""}`}
                  >
                    {formatSlot(slot.startHour, slot.endHour)}
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-border pt-4">
          {booking ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-primary bg-primary/10 p-4 text-center">
                <p className="flex items-center justify-center gap-2 text-sm">
                  <Timer className="size-4" /> Your slot is held for
                </p>
                <p role="timer" className="font-manrope text-4xl font-extrabold tabular-nums">
                  {countdown}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {booking.date.slice(0, 10)}, {formatSlot(booking.startHour, booking.endHour)}
                </p>
              </div>
              <Button
                type="button"
                onClick={handlePay}
                disabled={paymentPending}
                aria-live="polite"
                className="h-11 w-full cursor-pointer rounded-xl font-semibold"
              >
                {paymentPending && (
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />
                )}
                {paymentPending
                  ? "Redirecting to checkout..."
                  : `Pay now ৳${booking.amount.toLocaleString("en-US")}`}
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  {range ? formatSlot(range.start, range.end) : "Select one or more hours"}
                </p>
                <p className="font-manrope text-2xl font-extrabold">
                  ৳{total.toLocaleString("en-US")}
                </p>
              </div>
              <Button
                onClick={handleBook}
                disabled={!range || bookingCreating}
                className="h-11 w-full cursor-pointer rounded-xl font-semibold"
              >
                {bookingCreating && <LoaderCircle
                                aria-hidden="true"
                                className="animate-spin"
                                size={18}
                              />}
                {bookingCreating ? "Booking..." : "Book now"}
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default TurfDetails;