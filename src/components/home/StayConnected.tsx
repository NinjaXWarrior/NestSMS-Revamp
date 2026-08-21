"use client";

import Image from "next/image";
import socialProofData from "@/constants/social-proof.json";
import { Text } from "../common/layout";
import FallingText from "../reusable/FallingText";

type SocialIcon = {
  src: string;
  name: string;
};

const iconPositionClasses = [
  "right-[60%] bottom-40 h-16 w-16 -rotate-12 md:size-18",
  "right-[40%] bottom-50 size-18 rotate-6",
  "right-[20%] bottom-45 size-16 -rotate-6",
  "right-[4%] bottom-60 size-18 rotate-12",
];

function SocialIconItem({
  icon,
  className,
}: {
  icon: SocialIcon;
  className: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute ${className} drop-shadow-lg select-none`}
      aria-hidden="true"
      draggable={false}
      onDragStart={e => e.preventDefault()}
    >
      <Image
        src={icon.src}
        alt={icon.name}
        fill
        className="object-contain"
        draggable={false}
      />
    </div>
  );
}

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

      <div className="relative mt-auto h-full w-full">
        <FallingText
          trigger="scroll"
          gravity={0.8}
          mouseConstraintStiffness={0.02}
          backgroundColor="transparent"
        >
          {social.icons.map((icon, index) => (
            <SocialIconItem
              key={icon.name}
              icon={icon}
              className={
                iconPositionClasses[index % iconPositionClasses.length]
              }
            />
          ))}
        </FallingText>
      </div>
    </div>
  );
}
