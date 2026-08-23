"use client";

import React from "react";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { PhoneMockupProps } from "@/types/home";

const PhoneMockup = ({
  message,
  variant = "ios",
  className,
}: PhoneMockupProps) => {
  const isAndroid = variant === "android";

  return (
    <div
      className={cn(
        "relative aspect-9/17 w-70 rounded-[44px] border-10 border-slate-900 bg-white p-3 shadow-2xl",
        isAndroid && "rounded-[36px] border-8 border-slate-800",
        className
      )}
    >
      {/* Status Bar */}
      <FlexRow className="mb-6 items-center justify-between px-3 text-xs font-semibold text-slate-800">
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
      <FlexColumn className="mb-6 items-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-[#949ba5]">
          <Icon name="solar:user-rounded-bold" className="size-9 text-white" />
        </div>
        <Text
          variant="labelSmall"
          weight="medium"
          className="-mt-1 mb-2 rounded-full bg-[#2B2B2B]/10 px-2 py-1 text-slate-600"
        >
          THE_ALERT
        </Text>
        <Text variant="labelXSmall" className="text-slate-400">
          Today at 11:24 PM
        </Text>
      </FlexColumn>

      {/* Message Bubble */}
      <div
        className="max-h-75 overflow-auto rounded-2xl rounded-tl-sm bg-blue-50 p-3.5 text-xs leading-relaxed wrap-break-word text-slate-800"
        style={{
          scrollbarWidth: "thin",
        }}
      >
        {message}
      </div>
    </div>
  );
};

export default React.memo(PhoneMockup);
