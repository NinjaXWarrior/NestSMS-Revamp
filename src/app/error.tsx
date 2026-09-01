"use client";

import { useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { FlexColumn, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <FlexColumn gap={1} className="flex-1 items-center justify-center px-6 py-6 text-center">
      <Icon
        name="lucide:alert-triangle"
        className="text-destructive mb-6 size-20 cursor-default stroke-1"
      />

      <Text as="h2" variant="heading3" weight="semibold">
        Something went wrong
      </Text>

      <Text variant="paragraphXSmall" weight="medium" className="max-w-md">
        An unexpected error occurred while loading this page.b Please try again, or contact support
        at{" "}
        <Link href={"tel:+977-9715111199"} className="text-primary hover:underline">
          +977-9715111199
        </Link>{" "}
        if the problem persists.
      </Text>

      <Button onClick={reset} className="mt-6">
        Try again
      </Button>
    </FlexColumn>
  );
}
