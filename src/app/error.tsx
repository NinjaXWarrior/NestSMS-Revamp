"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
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
    <FlexColumn className="relative flex-1 items-center justify-center gap-2 px-6 py-6 text-center">
      <Image
        src="/images/home/video_placeholder.avif"
        alt="Error"
        width={1000}
        height={1000}
        className="absolute inset-0 h-full w-full object-cover blur-xl"
      />
      <div className="relative z-10 flex flex-col items-center justify-center gap-2">
        <Image
          src={"/images/shared/logo/nestsms-logo.svg"}
          alt="Nest SMS Logo"
          width={100}
          height={100}
          className="mb-4 w-50"
        />
        <Text as="h2" variant="heading3" weight="semibold">
          We’re Currently Under Maintenance
        </Text>

        <Text variant="paragraphXSmall" weight="medium" className="max-w-xl">
          We’re performing some maintenance to improve your experience. This page is temporarily
          unavailable. Please try again in a few moments. If the issue persists, contact our support
          team at{""}
          <Link href="tel:+977-9715111199" className="text-primary hover:underline">
            +977-9715111199
          </Link>
          {""}
          or{""}
          <Link href="mailto:support@nestsms.com" className="text-primary hover:underline">
            support@nestsms.com
          </Link>
          .
        </Text>

        <Button onClick={reset} className="mt-6 dark:text-black!">
          Try Again
        </Button>
      </div>
    </FlexColumn>
  );
}
