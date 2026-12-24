"use client";

import Link from "next/link";
import { ArrowUpRight, CircleDot, LoaderCircle, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useGetMe, useLogout } from "@/hooks";
import MobileNav from "./MobileNav";

const publicLinks = [
  { label: "All turfs", href: "/turfs" },
  { label: "Bookings", href: "/bookings" },
];

export default function NavBar() {
  const { data, isPending } = useGetMe();
  const user = data?.data;
  const isLoggedIn = Boolean(user);
  const links = isLoggedIn
    ? [...publicLinks, { label: "Dashboard", href: `/dashboard/${user.role.toLowerCase()}` }]
    : publicLinks;
  const router = useRouter();
  const { mutate: logout } = useLogout();
  const queryClient = useQueryClient();


  console.log(data,"use get me")
  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.success("Log out success");
        queryClient.removeQueries({
          queryKey: ["user"],
        });
        router.push("/login");
      },
      onError: () => {
        toast.error("Log out failed");
      },
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95">
      <div className="mx-auto grid min-h-20 max-w-7xl grid-cols-[1fr_auto] items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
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

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden justify-self-end lg:block">
          {isPending ? (
            <span
              role="status"
              className="inline-flex h-10 items-center gap-2 px-2 text-sm text-muted-foreground"
            >
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin text-primary"
              />
              Authenticating...
            </span>
          ) : isLoggedIn ? (
            <Button
              type="button"
              variant="destructive"
              onClick={handleLogout}
              className="h-10 rounded-full px-5"
            >
              <LogOut aria-hidden="true" />
              Logout
            </Button>
          ) : (
            <Link
              href="/register"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Get started
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          )}
        </div>

        <MobileNav
          links={links}
          isLoggedIn={isLoggedIn}
          isPending={isPending}
          handleLogout={handleLogout}
        />
      </div>
    </header>
  );
}