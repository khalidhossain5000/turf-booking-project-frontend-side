"use client";

import ErrorScreen from "@/components/errors/error-screen";
import "./globals.css";

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-screen bg-background text-foreground">
        <ErrorScreen error={error} retry={retry} />
      </body>
    </html>
  );
}
