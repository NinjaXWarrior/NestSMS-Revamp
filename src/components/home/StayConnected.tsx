"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { SOCIAL_PROOF } from "@/constants/home";
import { Text } from "../common/layout";

const FallingText = dynamic(() => import("../reusable/FallingText"), { ssr: false });

const ICON_STYLES = [
  "right-[60%] bottom-8 -rotate-6 size-16 md:size-15 ",
  "right-[40%] bottom-6 size-16 md:size-18 rotate-6",
  "right-[20%] bottom-7 size-16 md:size-18 -rotate-6",
  "right-[4%] bottom-20 size-16 md:size-18 rotate-12",
];

function openLink(href?: string) {
  if (href) window.open(href, "_blank", "noopener,noreferrer");
}

export default function StayConnected() {
  const { social } = SOCIAL_PROOF;
  const [enablePhysics, setEnablePhysics] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnablePhysics(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative flex h-full min-h-80 flex-col overflow-hidden rounded-[2rem] bg-[#f4f5f7] lg:min-h-80">
      <Text
        as="h3"
        variant="heading4"
        weight="bold"
        className="z-10 px-8 pt-8 text-[24px]! whitespace-pre-line text-slate-900"
      >
        {social.title}
      </Text>

      {/* Desktop View: Draggable/Falling Animation */}
      {enablePhysics && (
        <div className="relative hidden h-full w-full lg:block">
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
                onDoubleClick={() => openLink(icon.href)}
                className={`absolute cursor-grabbing! drop-shadow-lg ${ICON_STYLES[index] || ""}`}
                style={{ position: "absolute" }}
              >
                <Image
                  src={icon.src}
                  alt={icon.name}
                  fill
                  className="object-contain"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>
            ))}
          </FallingText>
        </div>
      )}

      {/* Mobile/Tablet View: Static Images */}
      <div className="relative h-full w-full flex-1 overflow-hidden lg:hidden">
        {social.icons.map((icon, index) => (
          <div
            key={`static-${icon.name}`}
            onDoubleClick={() => openLink(icon.href)}
            className={`absolute drop-shadow-lg ${ICON_STYLES[index] || ""}`}
            style={{ position: "absolute" }}
          >
            <Image
              src={icon.src}
              alt={icon.name}
              fill
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="pointer-events-none! object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
