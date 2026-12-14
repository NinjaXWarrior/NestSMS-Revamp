"use client";

import Image from "next/image";
import Link from "next/link";
import { FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { GET_STARTED_URL } from "@/constants/common-content";
import { LOGIN_URL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_LOGO_SRC } from "@/constants/navbar";
import { NavMenu } from "./NavMenu";

export function DesktopNavbar() {
  return (
    <>
      {/* Nav links — hidden below lg: */}
      <div className="hidden lg:block">
        <NavMenu />
      </div>

      {/* Right-side actions — hidden below lg: */}
      <FlexRow className="hidden items-center gap-5 py-3 lg:flex">
        <Link
          href={PHONE_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 xl:flex"
        >
          <Image src={WHATSAPP_LOGO_SRC} alt="" width={24} height={24} className="h-6 w-6" />
          <Text variant="labelLarge" weight="medium" as="span" className="whitespace-nowrap">
            {PHONE_DISPLAY}
          </Text>
        </Link>
        <Link href={LOGIN_URL} className="hover:text-primary font-medium whitespace-nowrap">
          Login
        </Link>
        <Link href={GET_STARTED_URL}>
          <Button size="lg" className="lg:shadow-none!">
            Get Started
          </Button>
        </Link>
      </FlexRow>
    </>
  );
}
