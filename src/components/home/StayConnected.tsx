"use client";

import Image from "next/image";
import socialProofData from "@/constants/social-proof.json";
import { Text } from "../common/layout";
import FallingText from "../reusable/FallingText";

export default function StayConnected() {
  const { social } = socialProofData;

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
      <div className="relative mt-auto h-55 w-full">
        <FallingText
          trigger="scroll"
          gravity={1}
          mouseConstraintStiffness={0.9}
          backgroundColor="transparent"
        >
          <div className="pointer-events-none absolute right-[60%] bottom-8 h-16 w-16 -rotate-12 drop-shadow-lg md:size-18">
            <Image
              src={social.icons[0].src}
              alt={social.icons[0].name}
              fill
              className="object-contain"
            />
          </div>
          <div className="pointer-events-none absolute right-[40%] bottom-6 size-18 rotate-6 drop-shadow-lg">
            <Image
              src={social.icons[1].src}
              alt={social.icons[1].name}
              fill
              className="object-contain"
            />
          </div>
          <div className="pointer-events-none absolute right-[20%] bottom-7 size-16 -rotate-6 drop-shadow-lg">
            <Image
              src={social.icons[2].src}
              alt={social.icons[2].name}
              fill
              className="object-contain"
            />
          </div>
          <div className="pointer-events-none absolute right-[4%] bottom-20 size-18 rotate-12 drop-shadow-lg">
            <Image
              src={social.icons[3].src}
              alt={social.icons[3].name}
              fill
              className="object-contain"
            />
          </div>
        </FallingText>
      </div>
    </div>
  );
}
