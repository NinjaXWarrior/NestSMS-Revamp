"use client";

import React from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { PhoneMockupProps } from "@/types/home";

const PhoneMockup = ({
  message,
  variant = "ios",
  iphoneFrame = false,
  className,
  shadow,
}: PhoneMockupProps) => {
  const isAndroid = variant === "android";

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <div
      className={cn(
        "relative flex aspect-9/17 h-130 w-65 flex-col rounded-[44px] border-6 border-slate-900 bg-white p-3 shadow-2xl",
        isAndroid && "rounded-[26px] border-8 border-slate-800",
        iphoneFrame &&
          "h-130 w-65 rounded-[35px] border-8 border-zinc-900 bg-transparent p-0 shadow-[0_0_2px_2px_rgba(255,255,255,0.1)]",
        className,
      )}
    >
      {iphoneFrame && (
        <>
          <div className="pointer-events-none absolute -inset-px rounded-[30px] border-3 border-zinc-700/40" />
          {/* <div className="absolute top-2 left-1/2 z-20 h-[20px] w-[72px] -translate-x-1/2 rounded-full bg-zinc-900" /> */}
          <div className="absolute top-20 -left-3 h-8 w-1.5 rounded-l-md bg-zinc-900 shadow-md" />
          <div className="absolute top-36 -left-3 h-12 w-1.5 rounded-l-md bg-zinc-900 shadow-md" />
          <div className="absolute top-52 -left-3 h-12 w-1.5 rounded-l-md bg-zinc-900 shadow-md" />
          <div className="absolute top-36 -right-3 h-16 w-1.5 rounded-r-md bg-zinc-900 shadow-md" />
        </>
      )}

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col",
          iphoneFrame && "overflow-hidden rounded-[30px] bg-white p-3",
        )}
      >
        {/* Status Bar */}
        <FlexRow
          className={cn(
            "mb-5 shrink-0 items-center justify-between px-3 text-xs font-semibold text-slate-800",
            iphoneFrame && "pt-",
          )}
        >
          <span>11:24</span>

          {isAndroid ? (
            <div className="mx-auto h-3 w-3 rounded-lg bg-black" />
          ) : iphoneFrame ? (
            <div className="h-4 w-11!" aria-hidden="true" />
          ) : (
            <div className="bg- mx-auto flex h-6 w-16 items-center justify-center rounded-full">
              <div className="mr-2 ml-auto h-2 w-2 rounded-lg bg-slate-900" />
            </div>
          )}

          <div className={cn("flex items-center gap-1.5", iphoneFrame ? "w-13" : "w-10")}>
            <div className="flex items-end gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-2.5 w-0.5 rounded-[.5px] bg-black"
                  style={{
                    height: `${i + 1 * 5}px`,
                  }}
                />
              ))}
            </div>
            {!isAndroid && <Icon name="f7:wifi" className="size-3" />}
            <Icon name="bi:battery-half" className="size-3.5" />
          </div>
        </FlexRow>

        {/* Contact Header */}
        <FlexColumn className="mb-2 shrink-0 items-center">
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

        <div className="mt-auto mb-2 flex min-h-0 w-full flex-1 flex-col">
          <Text variant="labelXSmall" className="pb-4 text-center text-[#909093]">
            <span className="font-medium">Today</span> at 11:24 PM
          </Text>
          {/* Message Container Area */}
          <div className="flex min-h-0 w-full flex-1 flex-col items-start justify-end overflow-hidden">
            {/* Message Bubble */}
            <div
              onWheel={handleWheel}
              className="max-h-full w-full touch-pan-y scrollbar-none overflow-y-auto overscroll-contain rounded-2xl rounded-tl-sm bg-[#E8F4FF] p-3.5 leading-relaxed font-medium break-all whitespace-pre-line [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {message}
            </div>
          </div>
        </div>
      </div>

      {shadow && (
        <div className="absolute -bottom-19 left-1/2 mt-2 h-10 w-62.5 -translate-x-1/2 bg-[radial-gradient(43.56%_20.27%_at_50%_50%,#333333_14%,rgba(217,217,217,0)_100%)] opacity-60 sm:-mt-4 sm:h-12 sm:w-75 lg:h-16" />
      )}
    </div>
  );
};

export default React.memo(PhoneMockup);
