"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CircleDot, RotateCcw } from "lucide-react";

type ErrorScreenProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorScreen({ error, retry }: ErrorScreenProps) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <main
      aria-labelledby="error-heading"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground sm:px-6"
    >
      <title>Something went wrong | KickSlot</title>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_45%,transparent)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_at_center,black_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-36 size-[30rem] rounded-full bg-emerald-500/[0.06] blur-3xl"
      />

      <div className="relative w-full max-w-xl">
        <Link
          href="/"
          aria-label="KickSlot home"
          className="mx-auto mb-8 flex w-fit items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CircleDot aria-hidden="true" size={23} strokeWidth={2.2} />
          </span>
          <span className="flex flex-col text-left">
            <span className="text-lg leading-tight font-bold tracking-tight">
              KickSlot
            </span>
            <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
              Pick a slot. Play on.
            </span>
          </span>
        </Link>

        <section className="overflow-hidden rounded-3xl border border-border/80 bg-card/90 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-0 select-none text-[8rem] leading-none font-black tracking-tighter text-white/[0.025] sm:right-8 sm:text-[10rem]"
            >
              !
            </span>

            <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10 text-destructive">
              <AlertTriangle aria-hidden="true" size={30} strokeWidth={1.8} />
            </div>

            <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-destructive uppercase">
              Unexpected error
            </p>
            <h1
              id="error-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Something went wrong
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              We couldn&apos;t load this page. Try again, or head back home and
              start fresh.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={retry}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <RotateCcw aria-hidden="true" size={16} />
                Try again
              </button>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <ArrowLeft aria-hidden="true" size={16} />
                Back to home
              </Link>
            </div>
          </div>
          <div className="border-t border-border/70 px-6 py-4 text-center text-xs text-muted-foreground">
            Please try again in a moment.
          </div>
        </section>
      </div>
    </main>
  );
}
