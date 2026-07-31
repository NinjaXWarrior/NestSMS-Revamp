"use client"; // Error boundaries must be Client Components
import { useEffect } from "react";

import Icon from "@/components/common/icon";
import { FlexColumn, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <FlexColumn
      gap={4}
      className="flex-1 items-center justify-center px-6 py-6 text-center"
    >
      <Icon
        name="lucide:alert-triangle"
        className="text-destructive cursor-default text-4xl lg:text-5xl"
      />
      <Text as="h2" variant="heading3" weight="semibold">
        Something went wrong
      </Text>
      <Text variant="paragraphXSmall" weight="medium" className="max-w-md">
        An unexpected error occurred while loading this page. Please try again.
      </Text>
      <Button onClick={() => unstable_retry()}>Try again</Button>
    </FlexColumn>
  );
}
