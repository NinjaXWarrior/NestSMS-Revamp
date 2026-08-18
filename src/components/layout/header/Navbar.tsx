"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, FlexRow } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { DesktopNavbar } from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";

const NEST_SMS_DESKTOP_LOGO_SRC: string =
  "/images/shared/navbar/nestSmsLogo.png";
const NEST_SMS_MOBILE_LOGO_SRC: string =
  "/images/shared/navbar/mobile-nestsms-logo.png";

export interface NavbarProps {
  className?: string;
}

export default function Navbar({ className }: NavbarProps): React.JSX.Element {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = isScrolled || isSubmenuOpen;

  return (
    <Container
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "flex justify-center p-2 lg:rounded-md",
        "transform-gpu transition-[backdrop-filter,background-color,transform] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)]",
        // Mobile: blur + bg live here
        isSolid
          ? "bg-[#FFFFFFB3] backdrop-blur-md backdrop-saturate-150"
          : "bg-transparent",
        // lg and above: hand blur/bg back to FlexRow, keep Container neutral
        "lg:bg-transparent lg:backdrop-blur-none lg:backdrop-saturate-100",
        className
      )}
    >
      <FlexRow
        className={cn(
          "w-full items-center justify-between rounded-sm py-2 lg:rounded-lg lg:px-4",
          "lg:max-w-7xl",
          "transform-gpu transition-[backdrop-filter,background-color,transform] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)]",
          // Mobile: no blur/bg — disabled, Container handles it
          "bg-transparent",
          // lg and above: original behavior restored
          isSolid &&
            "lg:bg-[#FFFFFFB3] lg:backdrop-blur-md lg:backdrop-saturate-150"
        )}
      >
        {/* Logo — shared by both breakpoints */}
        <Link href="/" className="shrink-0">
          <Image
            src={NEST_SMS_DESKTOP_LOGO_SRC}
            alt="Nest SMS Logo"
            width={120}
            height={32}
            priority
            className="hidden h-5 w-auto sm:h-6 lg:block"
          />

          <Image
            src={NEST_SMS_MOBILE_LOGO_SRC}
            alt="Nest SMS Logo"
            width={120}
            height={32}
            priority
            className="block h-6 w-auto sm:h-6 lg:hidden"
          />
        </Link>

        <DesktopNavbar onSubmenuOpenChange={setIsSubmenuOpen} />
        <MobileNavbar />
      </FlexRow>
    </Container>
  );
}
