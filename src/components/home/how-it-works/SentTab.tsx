"use client";

import React from "react";
import Image from "next/image";
import PhoneMockup from "./PhoneMockup";

interface SentTabProps {
  message: string;
}

const SentTab = ({ message }: SentTabProps) => {
  return (
    <div className="animate-fadeIn mx-auto flex max-w-4xl flex-col items-center">
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8">
        {/* Left Phone: iOS */}
        <div className="relative flex flex-col items-center">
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
        </div>

        {/* Right Phone: Android */}
        <div className="relative flex flex-col items-center">
          <div className="absolute -top-5 -right-5 z-20 flex -rotate-20 items-center justify-center">
            <Image
              src="/images/home/message.png"
              alt="Message Icon"
              width={120}
              height={120}
              className="size-16"
            />
            <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-lg bg-red-500 ring-2 ring-white" />
          </div>
          <PhoneMockup message={message} variant="android" />
          <div className="mt-4 h-3 w-44 rounded-lg bg-slate-900/10 blur-sm" />
        </div>
      </div>
    </div>
  );
};

export default React.memo(SentTab);
