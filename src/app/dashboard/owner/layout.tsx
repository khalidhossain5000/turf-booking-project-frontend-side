import RoleGuard from "@/components/auth/role-guard";
import type { ReactNode } from "react";

export default function OwnerLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <RoleGuard roles={["OWNER"]}>
            {children}
        </RoleGuard>
    );
}