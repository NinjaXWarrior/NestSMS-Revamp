"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SOCIAL_PROOF } from "@/constants/home";
import { Text } from "../common/layout";
import FallingText from "../reusable/FallingText";

const ICON_STYLES = [
  "right-[60%] bottom-8 -rotate-6 size-16 md:size-18",
  "right-[40%] bottom-6 size-16 md:size-18 rotate-6",
  "right-[20%] bottom-7 size-16 md:size-18 -rotate-6",
  "right-[4%] bottom-20 size-16 md:size-18 rotate-12",
];

export default function StayConnected() {
  const { social } = SOCIAL_PROOF;
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    // Check if screen is lg or larger (1024px)
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    // Initial check
    checkScreenSize();

    // Add resize listener
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <div className="relative flex min-h-80 flex-col overflow-hidden rounded-[2rem] bg-[#f4f5f7] lg:min-h-90">
      <Text
        as="h3"
        variant="heading4"
        weight="bold"
        className="z-10 px-8 pt-8 whitespace-pre-line text-slate-900"
      >
        {social.title}
      </Text>

      <div className="relative h-full w-full">
        {/* Static icons for small/medium screens */}
        <div className="lg:hidden">
          {social.icons.map((icon, index) => (
            <div
              key={icon.name}
              className={`pointer-events-none absolute drop-shadow-lg ${ICON_STYLES[index] || ""}`}
            >
              <Image src={icon.src} alt={icon.name} fill className="object-contain" />
            </div>
          ))}
        </div>

        {/* Animated icons for large screens */}
        <div className="hidden lg:block">
          <FallingText
            trigger="scroll"
            gravity={0.8}
            mouseConstraintStiffness={0.02}
            backgroundColor="transparent"
            startFromTop={true}
          >
            {social.icons.map((icon, index) => (
              <div
                key={icon.name}
                className={`pointer-events-none absolute drop-shadow-lg ${ICON_STYLES[index] || ""}`}
              >
                <Image src={icon.src} alt={icon.name} fill className="object-contain" />
              </div>
            ))}
          </FallingText>
        </div>
      </div>
    </div>
  );
}
