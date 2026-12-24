"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  CircleDot,
  LoaderCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useGetMe, useLogout } from "@/hooks";
import { getDashboardLinks } from "./dashboard-links";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const { data } = useGetMe();
  const user = data?.data;
  const roleBaseLink = user ? `/dashboard/${user.role.toLowerCase()}` : "";
  const links = user ? getDashboardLinks(user.role, roleBaseLink) : [];

  function handleLogout() {
    logout(undefined, {
      onSuccess: () => {
        queryClient.removeQueries({ queryKey: ["user"] });
        toast.success("Log out success");
        router.push("/login");
      },
      onError: () => {
        toast.error("Log out failed");
      },
    });
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <button
        type="button"
        aria-label="Close dashboard navigation"
        tabIndex={isSidebarOpen ? 0 : -1}
        onClick={closeSidebar}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          isSidebarOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-card px-4 py-5 transition-transform duration-300 ease-out lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={closeSidebar}
            className="flex items-center gap-2.5"
            aria-label="KickSlot home"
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

          <button
            type="button"
            aria-label="Close dashboard navigation"
            onClick={closeSidebar}
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <nav aria-label="Dashboard navigation" className="mt-10">
          <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            Workspace
          </p>
          <ul className="space-y-1.5">
            {links.map(({ label, href, icon: Icon }) => {
              const isActive =
                pathname === href ||
                (href !== roleBaseLink && pathname.startsWith(`${href}/`));

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeSidebar}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" size={18} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto border-t border-border pt-4">
          <Button
            type="button"
            variant="destructive"
            disabled={isLoggingOut}
            onClick={handleLogout}
            className="h-11 w-full justify-start rounded-xl px-3"
          >
            {isLoggingOut ? (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
            ) : (
              <LogOut aria-hidden="true" size={18} />
            )}
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label="Open dashboard navigation"
            aria-expanded={isSidebarOpen}
            onClick={() => setIsSidebarOpen(true)}
            className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          >
            <Menu aria-hidden="true" size={19} />
          </button>
          <span className="text-sm font-semibold">
            {user?.role
              ? `Welcome to your ${user.role.toLowerCase()} dashboard`
              : "Dashboard"}
          </span>
        </header>

        <main className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
