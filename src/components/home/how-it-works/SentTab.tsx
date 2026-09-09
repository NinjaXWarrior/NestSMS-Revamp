"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { FlexColumn, FlexRow } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { SentTabProps } from "@/types/home";
import PhoneMockup from "./PhoneMockup";

const SentTab = ({ message }: SentTabProps) => {
  return (
    <FlexColumn className="animate-fadeIn mx-auto max-w-4xl items-center">
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8">
        {/* Left Phone: iOS */}
        <FlexColumn className="relative items-center">
          <div className="absolute -top-5 -left-5 z-20 flex -rotate-20 items-center justify-center">
            <Image
              src="/images/home/message.png"
              alt="Message Icon"
              width={120}
              height={120}
              className="size-16 rotate-y-180"
            />
            <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-lg bg-red-500 ring-2 ring-white" />
          </div>
          <PhoneMockup message={message} />
          <div className="mt-4 h-3 w-44 rounded-lg bg-slate-900/10 blur-sm" />
        </FlexColumn>

        {/* Right Phone: Android */}
        <FlexColumn className="relative items-center">
          <FlexRow className="absolute -top-5 -right-5 z-20 -rotate-20 items-center justify-center">
            <Image
              src="/images/home/message.png"
              alt="Message Icon"
              width={120}
              height={120}
              className="size-16"
            />
            <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-lg bg-red-500 ring-2 ring-white" />
          </FlexRow>
          <PhoneMockup message={message} variant="android" />
          <div className="mt-4 h-3 w-44 rounded-lg bg-slate-900/10 blur-sm" />
        </FlexColumn>
      </div>

      <Link href="https://myaccount.nestsms.com/login" className="mt-8">
        <Button>
          Send SMS Now <Icon icon="heroicons:arrow-right" className="size-4" />
        </Button>
      </Link>
    </FlexColumn>
  );
};

export default React.memo(SentTab);
