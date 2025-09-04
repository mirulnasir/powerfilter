"use client";

import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "./error-fallback";
import * as Sentry from "@sentry/nextjs";

interface AppErrorBoundaryProps {
  children: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fallback?: React.ComponentType<any>;
  onReset?: () => void;
}

/**
 * Application-wide error boundary wrapper
 * Integrates with Sentry for error reporting and provides consistent error handling
 */
export function AppErrorBoundary({
  children,
  fallback: CustomFallback,
  onReset,
}: AppErrorBoundaryProps) {
  const handleError = (error: Error, info: { componentStack: string }) => {
    // Report to Sentry
    Sentry.captureException(error, {
      contexts: {
        react: {
          componentStack: info.componentStack,
        },
      },
    });

    if (process.env.NODE_ENV === "development") {
      console.error("Error Boundary caught an error:", error);
      console.error("Component stack:", info.componentStack);
    }
  };

  const handleReset = () => {
    onReset?.();
    if (typeof window !== "undefined") {
      // localStorage.removeItem('some-cache-key');
    }
  };

  return (
    <ErrorBoundary
      FallbackComponent={CustomFallback || ErrorFallback}
      onError={(error, info) =>
        handleError(error, { componentStack: info.componentStack ?? "" })
      }
      onReset={handleReset}
    >
      {children}
    </ErrorBoundary>
  );
}
