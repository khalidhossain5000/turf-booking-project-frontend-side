import {
  CalendarDays,
  LayoutDashboard,
  MapPin,
  Plus,
  Users,
} from "lucide-react";
import type { TUserRole } from "@/types";

type DashboardLink = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
};

type DashboardLinkBuilder = (roleBaseLink: string) => DashboardLink[];

const dashboardLinks: Record<TUserRole, DashboardLinkBuilder> = {
  PLAYER: (roleBaseLink) => [
    { label: "Dashboard", href: roleBaseLink, icon: LayoutDashboard },
    {
      label: "My bookings",
      href: `${roleBaseLink}/my-bookings`,
      icon: CalendarDays,
    },
  ],
  OWNER: (roleBaseLink) => [
    { label: "Dashboard", href: roleBaseLink, icon: LayoutDashboard },
    { label: "Create turf", href: `${roleBaseLink}/add-turfs`, icon: Plus },
    { label: "Manage turfs", href: `${roleBaseLink}/manage-turf`, icon: MapPin },
    {
      label: "Manage bookings",
      href: `${roleBaseLink}/manage-bookings`,
      icon: CalendarDays,
    },
  ],
  ADMIN: (roleBaseLink) => [
    { label: "Dashboard", href: roleBaseLink, icon: LayoutDashboard },
    {
      label: "Manage users",
      href: `${roleBaseLink}/manage-users`,
      icon: Users,
    },
  ],
};

export function getDashboardLinks(
  role: TUserRole,
  roleBaseLink: string,
): DashboardLink[] {
  return dashboardLinks[role](roleBaseLink.replace(/\/+$/, ""));
}
