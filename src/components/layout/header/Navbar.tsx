import Image from "next/image";
import Link from "next/link";
import React from "react";

import { Container, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { NavMenu } from "./NavMenu";

const NEST_SMS_LOGO_SRC: string = "/images/shared/navbar/nestSmsLogo.png";
const WHATSAPP_LOGO_SRC: string = "/images/shared/navbar/whatsapp.png";

export interface NavbarProps {
  className?: string;
}

export default function Navbar({ className }: NavbarProps): React.JSX.Element {
  return (
    <Container
      className={cn(
        "flex justify-center rounded-sm bg-white p-2 shadow-sm",
        className
      )}
    >
      <FlexRow className="min-w-7xl items-center justify-between">
        <Link href="/">
          <Image
            src={NEST_SMS_LOGO_SRC}
            alt="Nest SMS Logo"
            width={120}
            height={32}
            priority
            className="h-6 w-auto"
          />
        </Link>
        <NavMenu />
        <FlexRow className="items-center gap-4">
          <Link href="tel:+977-9715111188" className="flex items-center gap-2">
            <Image
              src={WHATSAPP_LOGO_SRC}
              alt="whatsapp Logo"
              width={24}
              height={24}
              priority
              className="h-6 w-6"
            />
            <Text variant="labelLarge" weight="medium" as="span">
              +977-9715111199
            </Text>
          </Link>
          <Button variant="default">Get Started</Button>
        </FlexRow>
      </FlexRow>
    </Container>
  );
}
