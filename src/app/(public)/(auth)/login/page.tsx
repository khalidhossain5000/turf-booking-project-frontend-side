import type { Metadata } from "next";

import LoginForm from "@/components/form/login.form";
import AuthPageShell from "@/components/layout/shared/AuthPageShell";
import type { TUserRole } from "@/types";

export const metadata: Metadata = {
  title: "Sign in | KickSlot",
  description: "Sign in to KickSlot and book your next turf session.",
};

const quickLoginAccounts: Record<
  TUserRole,
  { email: string; password: string }
> = {
  PLAYER: {
    email: process.env.TURF_PLAYER_EMAIL ?? "",
    password: process.env.TURF_PLAYER_PASS ?? "",
  },
  OWNER: {
    email: process.env.TURF_OWNER_EMAIL ?? "",
    password: process.env.TURF_OWNER_PASS ?? "",
  },
  ADMIN: {
    email: process.env.TURF_ADMIN_EMAIL ?? "",
    password: process.env.TURF_ADMIN_PASS ?? "",
  },
};

export default function LoginPage() {
  return (
    <AuthPageShell
      eyebrow="WELCOME BACK"
      title="Make time for the game."
      description="Sign in to find your next turf, manage your bookings, and get back on the field."
      highlights={["Find a turf", "Manage bookings", "Play your way"]}
    >
      <LoginForm quickLoginAccounts={quickLoginAccounts} />
    </AuthPageShell>
  );
}