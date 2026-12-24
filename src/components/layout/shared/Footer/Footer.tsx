import Link from "next/link";
import { ArrowUpRight, CircleDot } from "lucide-react";

type FooterProps = {
  isLoggedIn?: boolean;
};

const discoverLinks = [
  { label: "All turfs", href: "/turfs" },
  { label: "Bookings", href: "/bookings" },
];

export default function Footer({ isLoggedIn = false }: FooterProps) {
  const accountLinks = isLoggedIn
    ? [{ label: "Dashboard", href: "/dashboard" }]
    : [
        { label: "Sign in", href: "/login" },
        { label: "Get started", href: "/register" },
      ];

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr] lg:gap-16">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="KickSlot home"
              className="flex w-fit items-center gap-2.5"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <CircleDot aria-hidden="true" size={23} strokeWidth={2.2} />
              </span>
              <span className="flex flex-col">
                <span className="text-lg leading-tight font-bold tracking-tight text-foreground">
                  KickSlot
                </span>
                <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                  Pick a slot. Play on.
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Find a turf, choose a time, and get your game on.
            </p>
            <Link
              href="/turfs"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Find your next game
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <nav aria-label="Discover">
            <h2 className="text-sm font-semibold text-foreground">Discover</h2>
            <ul className="mt-4 space-y-3">
              {discoverLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <h2 className="text-sm font-semibold text-foreground">Account</h2>
            <ul className="mt-4 space-y-3">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-5">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} KickSlot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}