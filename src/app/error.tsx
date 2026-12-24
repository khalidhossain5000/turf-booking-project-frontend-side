"use client";

import ErrorScreen from "@/components/errors/error-screen";

type ErrorBoundaryProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return <ErrorScreen error={error} retry={retry} />;
}
