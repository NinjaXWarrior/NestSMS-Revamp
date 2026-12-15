"use client";

import { useRef } from "react";
import type { SnowCappedLogoApi } from "@/components/ui/snow-capped-logo";
import { NEST_SMS_DESKTOP_LOGO_SRC } from "@/constants/navbar";
import { SnowLogo } from "./ChristmasNavLogo";

/** The footer logo for Christmas: snow builds up on the letters and a click knocks it off. */
export default function ChristmasFooterLogo() {
  const api = useRef<SnowCappedLogoApi | null>(null);
  return (
    // 212 x 32, the same size as the footer's normal h-8 logo.
    <span className="relative block h-8 w-[212px]" onClick={() => api.current?.shake()}>
      <SnowLogo
        src={NEST_SMS_DESKTOP_LOGO_SRC}
        boxWidth={350}
        logoWidth={212}
        height={46}
        light
        apiRef={api}
      />
    </span>
  );
}
