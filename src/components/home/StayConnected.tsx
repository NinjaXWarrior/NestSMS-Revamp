"use client";

import Image from "next/image";
import { SOCIAL_PROOF } from "@/constants/home";
import { Text } from "../common/layout";
import FallingText from "../reusable/FallingText";

const ICON_STYLES = [
  "right-[60%] bottom-8 h-16 w-16 -rotate-12 md:size-18",
  "right-[40%] bottom-6 size-18 rotate-6",
  "right-[20%] bottom-7 size-16 -rotate-6",
  "right-[4%] bottom-20 size-18 rotate-12",
];

export default function StayConnected() {
  const { social } = SOCIAL_PROOF;

  return (
    <div className="relative flex min-h-80 flex-col overflow-hidden rounded-[2rem] bg-[#f4f5f7] p-8 pb-0 lg:min-h-90">
      <Text
        as="h3"
        variant="heading4"
        weight="bold"
        className="z-10 whitespace-pre-line text-slate-900"
      >
        {social.title}
      </Text>

      <div className="relative mt-auto h-full w-full">
        <FallingText
          trigger="scroll"
          gravity={0.8}
          mouseConstraintStiffness={0.02}
          backgroundColor="transparent"
        >
          {social.icons.map((icon, index) => (
            <div
              key={icon.name}
              className={`pointer-events-none absolute drop-shadow-lg ${
                ICON_STYLES[index] || ""
              }`}
            >
              <Image
                src={icon.src}
                alt={icon.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </FallingText>
      </div>
    </div>
  );
}
