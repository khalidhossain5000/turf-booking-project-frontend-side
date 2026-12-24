"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, CreditCard, Search } from "lucide-react";

import HeroSlotBoard from "./HeroSlotBoard";
import HeroTicker from "../hero-ticker";
import HeroPitch from "./HeroPitch";

const steps = [
  { icon: Search, title: "Find a turf", text: "Search by city, area and sport." },
  { icon: CalendarCheck, title: "Pick your hours", text: "See open slots for any date." },
  { icon: CreditCard, title: "Pay online", text: "The owner approves your booking." },
];

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <HeroPitch />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <h1 className="font-manrope text-5xl font-extrabold leading-none tracking-tight sm:text-6xl xl:text-7xl">
            Your team is ready. Grab the turf.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground lg:mx-0">
            KickSlot shows which hours are free for football, cricket and badminton.
            Book in a minute, pay online and skip the phone calls.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link href="/turfs" className="rounded-xl bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5">
              Find a turf
            </Link>
            <Link href="/register" className="rounded-xl border border-border bg-background/60 px-8 py-4 font-semibold backdrop-blur transition-colors hover:bg-accent">
              List your turf
            </Link>
          </div>

          <ol className="mt-12 grid gap-3 text-left sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-border bg-card/70 p-4 backdrop-blur">
                <Icon aria-hidden="true" className="mb-3 size-6 text-primary" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* the slot board floats gently */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto w-full max-w-lg"
        >
          <HeroSlotBoard />
        </motion.div>
      </div>

      <HeroTicker />
    </section>
  );
};

export default HeroSection;