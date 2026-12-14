"use client";

import Image from "next/image";
import Link from "next/link";
import { FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_LOGO_SRC } from "@/constants/navbar";
import { NavMenu } from "./NavMenu";

interface DesktopNavbarProps {
  onSubmenuOpenChange?: (open: boolean) => void;
}

export function DesktopNavbar({ onSubmenuOpenChange }: DesktopNavbarProps) {
  return (
    <>
      {/* Nav links: hidden below lg */}
      <div className="pointer-events-auto relative hidden lg:block">
        <NavMenu onOpenChange={onSubmenuOpenChange} />
      </div>

      {/* Right-side actions: hidden below lg */}
      <FlexRow className="pointer-events-auto hidden items-center gap-6 py-3 lg:flex lg:px-4">
        <Link href={PHONE_HREF} className="flex items-center gap-1">
          <Image
            src={WHATSAPP_LOGO_SRC}
            alt="whatsapp Logo"
            width={24}
            height={24}
            priority
            className="h-6 w-6"
          />
          <Text
            variant="labelLarge"
            weight="medium"
            as="span"
            className="truncate whitespace-nowrap"
          >
            {PHONE_DISPLAY}
          </Text>
        </Link>
        <Link href={"https://myaccount.nestsms.com/login"}>
          <Button variant="default" size="lg" className="lg:shadow-none!">
            Get Started
          </Button>
        </Link>
      </FlexRow>
    </>
  );
}
