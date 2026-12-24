import RoleGuard from "@/components/auth/role-guard";
import type { ReactNode } from "react";

export default function PlayerLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <RoleGuard roles={["PLAYER"]}>
            {children}
        </RoleGuard>
    );
}