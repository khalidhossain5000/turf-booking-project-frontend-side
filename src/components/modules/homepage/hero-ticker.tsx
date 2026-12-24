"use client";

import { motion, useReducedMotion } from "framer-motion";

const items = [
  "Football", "Cricket", "Badminton", "Hourly booking",
  "Online payment", "No double booking", "Night slots under lights",
];

const HeroTicker = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden border-y border-border bg-card/70 py-4 backdrop-blur">
      {/* the list is rendered twice so the loop has no gap */}
      <motion.div
        className="flex w-max"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-8 pr-8 font-manrope text-lg font-bold whitespace-nowrap">
                {item}
                <span className="size-2 rounded-full bg-primary" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroTicker;