"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Sample data for the preview; replace with the slots API later
const PRICE_PER_HOUR = 1200;

const slots = [
  { hour: 17, label: "5 PM", booked: false },
  { hour: 18, label: "6 PM", booked: true },
  { hour: 19, label: "7 PM", booked: true },
  { hour: 20, label: "8 PM", booked: false },
  { hour: 21, label: "9 PM", booked: false },
  { hour: 22, label: "10 PM", booked: false },
];

const HeroSlotBoard = () => {
  const [selected, setSelected] = useState<number[]>([20, 21]);

  // Only neighbouring hours can be selected together
  const toggleSlot = (hour: number) => {
    setSelected((prev) => {
      const first = prev[0];
      const last = prev[prev.length - 1];

      if (prev.includes(hour)) {
        // removing from either end keeps the range continuous
        return hour === first || hour === last
          ? prev.filter((h) => h !== hour)
          : [hour];
      }
      if (hour === first - 1) return [hour, ...prev];
      if (hour === last + 1) return [...prev, hour];
      return [hour];
    });
  };

  const total = selected.length * PRICE_PER_HOUR;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-2xl sm:p-7">
      {/* pitch markings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
        <div className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border" />
      </div>

      <div className="relative">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-manrope text-xl font-bold">Tonight&apos;s slots</h2>
            <p className="text-sm text-muted-foreground">Try picking your hours</p>
          </div>
          <p className="text-sm text-muted-foreground">Sample turf</p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {slots.map((slot) => {
            const isSelected = selected.includes(slot.hour);

            return (
              <motion.button
                key={slot.hour}
                type="button"
                disabled={slot.booked}
                aria-pressed={isSelected}
                onClick={() => toggleSlot(slot.hour)}
                whileTap={{ scale: 0.95 }}
                className={`rounded-xl border py-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ring ${
                  slot.booked
                    ? "cursor-not-allowed border-border bg-muted text-muted-foreground line-through"
                    : isSelected
                      ? "cursor-pointer border-primary bg-primary text-primary-foreground"
                      : "cursor-pointer border-border bg-background hover:border-primary"
                }`}
              >
                {slot.label}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3">
          <p className="text-sm text-muted-foreground">
            {selected.length} {selected.length === 1 ? "hour" : "hours"} selected
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={total}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="font-manrope text-2xl font-extrabold"
            >
              ৳{total.toLocaleString("en-US")}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default HeroSlotBoard;