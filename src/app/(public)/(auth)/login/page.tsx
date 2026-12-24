import type { Metadata } from "next";

import LoginForm from "@/components/form/login.form";
import AuthPageShell from "@/components/layout/shared/AuthPageShell";

export const metadata: Metadata = {
  title: "Sign in | KickSlot",
  description: "Sign in to KickSlot and book your next turf session.",
};

export default function LoginPage() {
  return (
    <AuthPageShell
      eyebrow="WELCOME BACK"
      title="Make time for the game."
      description="Sign in to find your next turf, manage your bookings, and get back on the field."
      highlights={["Find a turf", "Manage bookings", "Play your way"]}
    >
      <LoginForm />
    </AuthPageShell>
  );
}