"use client";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { RefreshCw, TableIcon } from "lucide-react";
import { FallbackProps } from "react-error-boundary";

/**
 * Specialized error fallback for table-related errors
 * Provides context-specific messaging and recovery options
 */
export function TableErrorFallback({
  error,
  resetErrorBoundary,
}: FallbackProps) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 p-6">
      <div className="flex flex-col items-center space-y-4 text-center">
        <TableIcon className="h-10 w-10 text-destructive" />

        <div className="space-y-2">
          <Text variant="h4" className="text-destructive">
            Table Loading Error
          </Text>
          <Text variant="p" className="text-muted-foreground text-sm max-w-md">
            Unable to load table data. This might be due to a network issue or
            invalid data format.
          </Text>
        </div>

        <Button onClick={resetErrorBoundary} size="sm" className="mt-4">
          <RefreshCw className="mr-2 h-3 w-3" />
          Reload Table
        </Button>
      </div>
    </div>
  );
}
