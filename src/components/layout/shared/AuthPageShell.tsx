import Link from "next/link";
import type { ReactNode } from "react";
import { CircleDot } from "lucide-react";

type AuthPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlights: readonly string[];
  children: ReactNode;
};

export default function AuthPageShell({
  eyebrow,
  title,
  description,
  highlights,
  children,
}: AuthPageShellProps) {
  return (
    <main className="relative isolate h-screen overflow-hidden bg-slate-950 px-4 py-3 text-slate-100 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 size-[34rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -right-48 size-[34rem] rounded-full bg-sky-500/5 blur-3xl"
      />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col">
        <Link
          href="/"
          aria-label="KickSlot home"
          className="flex w-fit shrink-0 items-center gap-2.5"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CircleDot aria-hidden="true" size={23} strokeWidth={2.2} />
          </span>
          <span className="flex flex-col">
            <span className="text-lg leading-tight font-bold tracking-tight text-white">
              KickSlot
            </span>
            <span className="mt-0.5 text-[11px] leading-tight text-slate-400">
              Pick a slot. Play on.
            </span>
          </span>
        </Link>

        <div className="grid min-h-0 flex-1 items-center gap-6 py-1 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <section className="hidden max-w-xl lg:block">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-rose-200">
              <span className="size-1.5 rounded-full bg-primary" />
              {eyebrow}
            </p>
            <h1 className="text-5xl leading-[1.08] font-bold tracking-tight text-white xl:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-400">
              {description}
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm font-semibold text-slate-200">
                Make every game easier to plan
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {highlights.map((label, index) => (
                  <div
                    key={label}
                    className="flex min-h-20 flex-col justify-between rounded-xl bg-white/[0.04] p-3"
                  >
                    <span className="text-xs font-semibold tracking-wider text-primary">
                      0{index + 1}
                    </span>
                    <span className="text-xs leading-5 text-slate-300">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {children}
        </div>

        <p className="hidden shrink-0 pb-1 text-[11px] text-slate-500 lg:block">
          Find your spot. Play your game.
        </p>
      </div>
    </main>
  );
}
