"use client";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { FallbackProps } from "react-error-boundary";

/**
 * Fallback component displayed when an error boundary catches an error
 * Provides user-friendly error message and retry functionality
 *
 * @param error - The error that was caught
 * @param resetErrorBoundary - Function to reset the error boundary and retry
 */
export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  // Log error for debugging in development
  if (process.env.NODE_ENV === "development") {
    console.error("Error caught by boundary:", error);
  }

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 p-8">
      <div className="flex flex-col items-center space-y-4 text-center">
        <AlertTriangle className="h-12 w-12 text-destructive" />

        <div className="space-y-2">
          <Text variant="h3" className="text-destructive">
            Something went wrong
          </Text>
          <Text variant="p" className="text-muted-foreground max-w-md">
            An unexpected error occurred. Please try refreshing the page or
            contact support if the problem persists.
          </Text>
        </div>

        {process.env.NODE_ENV === "development" && (
          <details className="mt-4 w-full max-w-lg">
            <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
              Error Details (Development)
            </summary>
            <pre className="mt-2 whitespace-pre-wrap rounded bg-muted p-3 text-xs text-destructive overflow-auto">
              {error.message}
              {error.stack && `\n\n${error.stack}`}
            </pre>
          </details>
        )}

        <Button onClick={resetErrorBoundary} className="mt-6">
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    </div>
  );
}
