"use client";

import Image from "next/image";
import Link from "next/link";
import { FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { NavMenu } from "./NavMenu";

const WHATSAPP_LOGO_SRC = "/images/shared/navbar/whatsapp.png";
const PHONE_HREF = "tel:+977-9715111188";
const PHONE_DISPLAY = "+977-9715111199";

interface DesktopNavbarProps {
  onSubmenuOpenChange?: (open: boolean) => void;
}

export function DesktopNavbar({ onSubmenuOpenChange }: DesktopNavbarProps) {
  return (
    <>
      {/* Nav links — hidden below lg: */}
      <div className="hidden lg:block">
        <NavMenu onOpenChange={onSubmenuOpenChange} />
      </div>

      {/* Right-side actions — hidden below lg: */}
      <FlexRow className="hidden items-center gap-4 lg:flex">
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
            variant="labelMedium"
            weight="medium"
            as="span"
            className="truncate whitespace-nowrap"
          >
            {PHONE_DISPLAY}
          </Text>
        </Link>
        <Button variant="default" size="md">
          Get Started
        </Button>
      </FlexRow>
    </>
  );
}
