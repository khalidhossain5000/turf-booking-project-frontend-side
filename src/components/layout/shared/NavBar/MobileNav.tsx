"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CircleDot,
  LoaderCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type NavLink = {
  label: string;
  href: string;
};

type MobileNavProps = {
  links: NavLink[];
  isLoggedIn: boolean;
  isPending: boolean;
  handleLogout: () => void;
};

export default function MobileNav({
  links,
  isLoggedIn,
  isPending,
  handleLogout,
}: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  function handleMenuLogout() {
    closeMenu();
    handleLogout();
  }

  return (
    <>
      <div className="justify-self-end lg:hidden">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(true)}
          className="flex size-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Menu aria-hidden="true" size={20} />
        </button>
      </div>

      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[60] transition-[visibility] duration-300 lg:hidden ${
          isOpen ? "visible" : "invisible delay-300"
        }`}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className={`absolute inset-0 bg-slate-950/65 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
            isOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        <aside
          inert={!isOpen}
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col overflow-y-auto border-l border-border bg-background px-5 pb-6 pt-5 shadow-2xl transition-transform duration-300 ease-in-out sm:px-7 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="KickSlot home"
              className="flex items-center gap-2.5"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <CircleDot aria-hidden="true" size={21} strokeWidth={2.2} />
              </span>
              <span className="flex flex-col">
                <span className="text-base leading-tight font-bold tracking-tight text-foreground">
                  KickSlot
                </span>
                <span className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                  Pick a slot. Play on.
                </span>
              </span>
            </Link>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X aria-hidden="true" size={19} />
            </button>
          </div>

          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mt-10 flex flex-col gap-2"
          >
            <p className="mb-1 px-3 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Explore
            </p>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-3.5 text-base font-medium text-foreground transition-colors hover:border-border hover:bg-muted"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-8">
            {isPending ? (
              <div
                role="status"
                className="flex h-12 items-center justify-center gap-2 text-sm text-muted-foreground"
              >
                <LoaderCircle
                  aria-hidden="true"
                  className="size-4 animate-spin text-primary"
                />
                Authenticating...
              </div>
            ) : isLoggedIn ? (
              <Button
                type="button"
                variant="destructive"
                onClick={handleMenuLogout}
                className="h-12 w-full rounded-full"
              >
                <LogOut aria-hidden="true" />
                Logout
              </Button>
            ) : (
              <Link
                href="/register"
                onClick={closeMenu}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Get started
                <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
