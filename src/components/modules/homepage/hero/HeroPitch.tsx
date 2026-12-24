"use client";

import { motion, useReducedMotion } from "framer-motion";

// Player positions on the pitch; the ball passes between them
const players = [
  { x: 180, y: 150 }, { x: 420, y: 430 }, { x: 640, y: 210 },
  { x: 880, y: 450 }, { x: 1020, y: 170 }, { x: 600, y: 320 },
];
const path = [...players, players[0]];

const HeroPitch = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* swinging floodlight beams */}
      {["left-0", "right-0"].map((side, i) => (
        <motion.div
          key={side}
          className={`absolute -top-1/4 ${side} h-full w-40 origin-top bg-linear-to-b from-primary/40 to-transparent blur-3xl sm:w-64`}
          animate={reduceMotion ? undefined : { rotate: i === 0 ? [-45, -10, -45] : [45, 10, 45] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="size-full text-foreground">
        <g fill="none" stroke="currentColor" strokeWidth="2" className="opacity-10">
          <rect x="40" y="40" width="1120" height="520" rx="8" />
          <path d="M600 40V560 M40 180H200V420H40 M1160 180H1000V420H1160" />
          <circle cx="600" cy="300" r="90" />
        </g>

        {players.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="9"
            className="fill-primary"
            animate={reduceMotion ? undefined : { r: [8, 13, 8], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35 }}
          />
        ))}

        {!reduceMotion && (
          <motion.circle
            r="7"
            className="fill-foreground"
            initial={{ cx: players[0].x, cy: players[0].y }}
            animate={{ cx: path.map((p) => p.x), cy: path.map((p) => p.y) }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
};

export default HeroPitch;