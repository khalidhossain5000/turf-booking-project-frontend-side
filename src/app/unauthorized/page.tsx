import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleDot, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Access restricted | KickSlot",
  description: "Your account doesn't have access to this page.",
};

export default function UnauthorizedPage() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-36 size-[30rem] rounded-full bg-emerald-500/[0.06] blur-3xl"
      />

      <div className="relative w-full max-w-2xl">
        <Link
          href="/"
          aria-label="KickSlot home"
          className="mx-auto mb-8 flex w-fit items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CircleDot aria-hidden="true" size={23} strokeWidth={2.2} />
          </span>
          <span className="flex flex-col">
            <span className="text-lg leading-tight font-bold tracking-tight">
              KickSlot
            </span>
            <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
              Pick a slot. Play on.
            </span>
          </span>
        </Link>

        <section
          aria-labelledby="unauthorized-heading"
          className="overflow-hidden rounded-3xl border border-white/10 bg-card/80 shadow-2xl shadow-black/20 backdrop-blur-xl"
        >
          <div className="relative px-6 py-10 text-center sm:px-12 sm:py-14">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-0 select-none text-[8rem] leading-none font-black tracking-tighter text-white/[0.025] sm:right-8 sm:text-[11rem]"
            >
              403
            </span>

            <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
              <ShieldAlert aria-hidden="true" size={30} strokeWidth={1.7} />
            </div>

            <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Access restricted
            </p>
            <h1
              id="unauthorized-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              You can&apos;t access this page
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              Your account doesn&apos;t have permission to view this area. If
              you think this is a mistake, please contact your administrator.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Back to home
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link
                href="/all-turfs"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Explore turfs
              </Link>
            </div>
          </div>
          <div className="border-t border-border/70 px-6 py-4 text-center text-xs text-muted-foreground">
            Error code <span className="font-medium text-foreground">403</span>
            <span aria-hidden="true" className="mx-2">·</span>
            Need help? Contact your administrator.
          </div>
        </section>
      </div>
    </main>
  );
}
