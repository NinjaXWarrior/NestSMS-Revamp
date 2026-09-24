"use client";

import React from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { PhoneMockupProps } from "@/types/home";

const PhoneMockup = ({ message, variant = "ios", className, shadow, size }: PhoneMockupProps) => {
  const isAndroid = variant === "android";

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <div
      className={cn(
        "relative flex aspect-9/17 h-[460px] w-60 flex-col rounded-[44px] border-6 border-slate-900 bg-white p-3 shadow-2xl",
        isAndroid && "rounded-[26px] border-6 border-slate-800",
        className,
      )}
    >
      {/* Status Bar */}
      <FlexRow className="mb-4 shrink-0 items-center justify-between px-3 text-xs font-semibold text-slate-800">
        <span>11:24</span>
        {/* Dynamic Island / Punch Hole */}
        {isAndroid ? (
          <div className="mx-auto h-3 w-3 rounded-lg bg-black" />
        ) : (
          <div className="mx-auto flex h-6 w-20 items-center justify-center rounded-full bg-black">
            <div className="mr-2 ml-auto h-2 w-2 rounded-lg bg-slate-900" />
          </div>
        )}
        <div className="flex w-10 items-center gap-1">
          <Icon name="lucide:signal" className="h-3 w-3" />
          {!isAndroid && <Icon name="lucide:wifi" className="h-3 w-3" />}
          <Icon name="lucide:battery-medium" className="h-3 w-3" />
        </div>
      </FlexRow>

      {/* Contact Header */}
      <FlexColumn className="mb-4 shrink-0 items-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-[#949ba5]">
          <Image
            src="/images/shared/icons/user.svg"
            alt="NN_ALERT"
            width={90}
            height={90}
            className="size-12"
          />
        </div>
        <Text
          variant="labelSmall"
          weight="medium"
          className="-mt-1 mb-2 rounded-full bg-[#2B2B2B]/5 px-4 py-1 text-xs! text-[#2B2B2B]"
        >
          NN_ALERT
        </Text>
      </FlexColumn>

      <div className="mt-auto mb-2">
        <Text variant="labelXSmall" className="pb-4 text-center text-[#909093]">
          <span className="font-medium">Today</span> at 11:24 PM
        </Text>
        {/* Message Container Area */}
        <div className="flex min-h-0 w-full flex-1 flex-col items-start overflow-hidden">
          {/* Message Bubble */}
          <div
            onWheel={handleWheel}
            className="max-h-full w-full touch-pan-y [scrollbar-width:none] overflow-y-auto overscroll-contain rounded-2xl rounded-tl-sm bg-[#E8F4FF] p-3.5 text-xs leading-relaxed font-medium break-all whitespace-pre-line [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {message}
          </div>
        </div>
      </div>

      {shadow && (
        <div className="absolute -bottom-19 left-1/2 mt-2 h-10 w-[250px] -translate-x-1/2 bg-[radial-gradient(43.56%_20.27%_at_50%_50%,#333333_14%,rgba(217,217,217,0)_100%)] opacity-60 sm:-mt-4 sm:h-12 sm:w-[300px] lg:h-16" />
      )}
    </div>
  );
};

export default React.memo(PhoneMockup);
