import type { Metadata } from "next";

import RegisterForm from "@/components/form/register.form";
import AuthPageShell from "@/components/layout/shared/AuthPageShell";

export const metadata: Metadata = {
  title: "Create account | KickSlot",
  description: "Create a KickSlot account to book or manage turf sessions.",
};

export default function RegisterPage() {
  return (
    <AuthPageShell
      eyebrow="JOIN KICKSLOT"
      title="There's a spot for you."
      description="Create a player or turf owner account and make your next game easier to plan."
      highlights={["Book as a player", "Join as an owner", "Get in the game"]}
    >
      <RegisterForm />
    </AuthPageShell>
  );
}