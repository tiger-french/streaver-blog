"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Heading, Text } from "@/components/ui/Typography";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <div className="w-full max-w-md space-y-4 text-center">
        <Heading level={3}>Something went wrong!</Heading>
        <Text variant="muted">
          {error.message || "An unexpected error occurred"}
        </Text>
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
