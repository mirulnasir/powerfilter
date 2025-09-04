"use client";

import { useErrorBoundary } from "react-error-boundary";
import * as Sentry from "@sentry/nextjs";

/**
 * Hook for manually triggering error boundaries
 * Useful for async operations that don't automatically trigger error boundaries
 *
 * @returns showBoundary function to trigger the nearest error boundary
 */
export function useErrorHandler() {
  const { showBoundary } = useErrorBoundary();

  /**
   * Shows error boundary and reports to Sentry
   * Use this for async errors that need to bubble up to error boundaries
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleError = (error: Error, context?: Record<string, any>) => {
    // Report to Sentry with context
    Sentry.captureException(error, {
      tags: context?.tags,
      extra: context?.extra,
    });

    // Trigger error boundary
    showBoundary(error);
  };

  return { handleError };
}
