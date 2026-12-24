
import Footer from "@/components/layout/shared/Footer/Footer";
import NavBar from "@/components/layout/shared/NavBar/NavBar";
import type { ReactNode } from "react";
import { Suspense } from "react";


export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">
            <NavBar />
            <main className="flex-1">
                <Suspense fallback={null}>{children}</Suspense>
            </main>
            <Footer />
        </div>
    );
}