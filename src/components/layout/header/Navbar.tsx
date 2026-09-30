"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, FlexRow } from "@/components/common/layout";
import { FROSTED_SURFACE } from "@/constants/common-content";
import {
  NavbarProps,
  NEST_SMS_DESKTOP_LOGO_SRC,
  NEST_SMS_MOBILE_LOGO_SRC,
} from "@/constants/navbar";
import { cn } from "@/lib/utils";
import { DesktopNavbar } from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";

export default function Navbar({ className }: NavbarProps): React.JSX.Element {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled(scrolled);
      setIsExpanded(false); // any scroll cancels the manual override
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCollapsed = isScrolled && !isExpanded;

  return (
    <Container
      className={cn(
        "fixed inset-x-0 top-0 z-[110]",
        "flex justify-center",
        "pointer-events-none max-lg:bg-[#FFFFFFB3] max-lg:backdrop-blur-lg max-lg:backdrop-saturate-150",
        "md:m-2 md:rounded-lg lg:mt-4",
        className,
      )}
    >
      <FlexRow
        className={cn(
          // Base layout and styling
          "w-full items-center justify-between py-2 lg:mt-2 lg:rounded-lg lg:py-0",
          "transform-gpu",
          // Smooth max-width transition – the only animatable property for width changes
          "transition-[max-width,background-color,backdrop-filter,transform] duration-500 ease-in-out",
          "will-change-[max-width]",
          "bg-transparent",
          FROSTED_SURFACE,

          // Always right‑aligned when narrower than the container
          "lg:ml-auto",

          // Expanded state: full width (no max‑width cap)
          "lg:max-w-full",

          // Collapsed state: capped width, rounded pill
          isCollapsed && "overflow-hidden rounded-full! lg:max-w-105",

          // Add gap only when expanded (prevents extra spacing in collapsed pill)
          !isCollapsed && "lg:gap-4",
        )}
      >
        <FlexRow
          className={cn(
            "shrink-0 items-center overflow-hidden",
            "transition-[max-width,opacity,margin] duration-500 ease-in-out",
            isCollapsed ? "lg:max-w-0 lg:opacity-0" : "lg:max-w-55 lg:pl-4 lg:opacity-100",
          )}
        >
          <Link href="/" className="pointer-events-auto shrink-0">
            <Image
              src={NEST_SMS_DESKTOP_LOGO_SRC}
              alt="Nest SMS Logo"
              width={744}
              height={112}
              loading="eager"
              sizes="186px"
              className="hidden h-5 w-auto sm:h-7 lg:block"
            />
            <Image
              src={NEST_SMS_MOBILE_LOGO_SRC}
              alt="Nest SMS Logo"
              width={108}
              height={65}
              loading="eager"
              sizes="54px"
              className="block h-7 w-auto sm:h-8 lg:hidden"
            />
          </Link>
        </FlexRow>

        <DesktopNavbar isCollapsed={isCollapsed} onExpand={() => setIsExpanded(true)} />
        <MobileNavbar />
      </FlexRow>
    </Container>
  );
}
