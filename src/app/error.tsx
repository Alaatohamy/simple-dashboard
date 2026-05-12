"use client";

import { useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert01Icon, Refresh01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("[Error Boundary]", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[800px] gap-4 p-8 text-center">
      <HugeiconsIcon 
        icon={Alert01Icon} 
        className="h-12 w-12 text-destructive" 
      /> 
      
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Something went wrong
        </h2>
        <p className="mt-1 text-sm text-muted-foreground max-w-md">
          {error.message || "An unexpected error occurred. Please try again."}
        </p>
      </div>

      <Button
        variant="outline"
        onClick={() => reset()}
        className="gap-2"
      >
        <HugeiconsIcon icon={Refresh01Icon} className="h-4 w-4" />
        Try again
      </Button>
    </div>
  );
}
