"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
  // Controls mobile menu open/close state — only relevant below the `lg` breakpoint
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Container
      className={cn(
        "flex max-w-7xl justify-center rounded-md bg-[#FFFFFF80] p-2",
        className
      )}
    >
      <FlexRow
        className={cn(
          "w-full items-center justify-between rounded-lg border-2 px-4 py-2",
          "lg:min-w-7xl" // fixed min-width only applies on large screens; full-width below that
        )}
      >
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src={NEST_SMS_LOGO_SRC}
            alt="Nest SMS Logo"
            width={120}
            height={32}
            priority
            className="h-5 w-auto sm:h-6"
          />
        </Link>

        {/* Desktop nav links — hidden on mobile/tablet, shown from lg: up */}
        <div className="hidden lg:block">
          <NavMenu />
        </div>

        {/* Desktop right-side actions — hidden on mobile/tablet */}
        <FlexRow className="hidden items-center gap-4 lg:flex">
          <Link href="tel:+977-9715111188" className="flex items-center gap-1">
            <Image
              src={WHATSAPP_LOGO_SRC}
              alt="whatsapp Logo"
              width={24}
              height={24}
              priority
              className="h-6 w-6"
            />
            <Text variant="labelMedium" weight="medium" as="span">
              +977-9715111199
            </Text>
          </Link>
          <Button variant="default" size="md">
            Get Started
          </Button>
        </FlexRow>

        {/* Mobile hamburger toggle — only visible below lg: */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(prev => !prev)}
          className="flex items-center justify-center rounded-sm p-2 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </FlexRow>

      {/* Mobile menu panel — slides/shows below lg: when toggled open */}
      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full z-50 border-t bg-white p-4 shadow-md lg:hidden">
          <div className="flex flex-col gap-4">
            <NavMenu />
            <Link
              href="tel:+977-9715111188"
              className="flex items-center gap-2"
            >
              <Image
                src={WHATSAPP_LOGO_SRC}
                alt="whatsapp Logo"
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <Text variant="labelLarge" weight="medium" as="span">
                +977-9715111199
              </Text>
            </Link>
            <Button variant="default" className="w-full">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </Container>
  );
}
