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
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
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
  const isSolid = (isScrolled || isSubmenuOpen) && !isCollapsed;

  return (
    <Container
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "flex justify-center lg:rounded-md lg:p-2",
        "max-lg:bg-[#FFFFFFB3] max-lg:backdrop-blur-lg max-lg:backdrop-saturate-150",
        className
      )}
    >
      <FlexRow
        className={cn(
          "w-full items-center justify-between py-3 lg:rounded-lg lg:px-4",
          "transform-gpu transition-[background-color,backdrop-filter,transform,width,margin] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)]",
          "bg-transparent",
          isSolid && FROSTED_SURFACE,
          isCollapsed && "lg:ml-auto lg:w-auto lg:justify-end lg:gap-4"
        )}
      >
        <FlexRow
          className={cn(
            "shrink-0 items-center overflow-hidden",
            "transition-[max-width,opacity,margin] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)]",
            isCollapsed
              ? "lg:-ml-4 lg:max-w-0 lg:opacity-0"
              : "lg:max-w-[220px] lg:opacity-100"
          )}
        >
          <Link href="/" className="shrink-0">
            <Image
              src={NEST_SMS_DESKTOP_LOGO_SRC}
              alt="Nest SMS Logo"
              width={2500}
              height={100}
              priority
              className="hidden h-5 w-auto sm:h-7 lg:block"
            />
            <Image
              src={NEST_SMS_MOBILE_LOGO_SRC}
              alt="Nest SMS Logo"
              width={120}
              height={32}
              priority
              className="block h-7 w-auto sm:h-8 lg:hidden"
            />
          </Link>
        </FlexRow>

        <DesktopNavbar
          onSubmenuOpenChange={setIsSubmenuOpen}
          isCollapsed={isCollapsed}
          onExpand={() => setIsExpanded(true)}
        />
        <MobileNavbar />
      </FlexRow>
    </Container>
  );
}
