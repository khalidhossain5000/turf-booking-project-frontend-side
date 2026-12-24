import { CircleDot, LoaderCircle } from "lucide-react";

const GlobalLoader = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-12 text-foreground"
    >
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

      <section className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-border/80 bg-card/95 text-center shadow-2xl shadow-black/20 backdrop-blur-sm">
        <div aria-hidden="true" className="h-1 w-full bg-primary/15">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
        </div>

        <div className="px-7 py-9 sm:px-10 sm:py-11">
          <div className="mx-auto flex w-fit items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <CircleDot aria-hidden="true" size={23} strokeWidth={2.2} />
            </span>
            <span className="text-lg font-bold tracking-tight">KickSlot</span>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mt-9 flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary"
          >
            <LoaderCircle
              className="size-8 animate-spin motion-reduce:animate-none"
              strokeWidth={1.8}
            />
          </div>

          <h1 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
            Getting things ready
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
            Taking you to your next page. This should only take a moment.
          </p>

          <p className="mt-7 border-t border-border pt-5 text-xs font-medium tracking-wide text-muted-foreground">
            PLEASE WAIT
          </p>
        </div>
      </section>
    </div>
  );
};

export default GlobalLoader;