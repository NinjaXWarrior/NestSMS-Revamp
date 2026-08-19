"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { FROSTED_SURFACE } from "@/constants/common-content";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_LOGO_SRC,
} from "@/constants/navbar";
import { cn } from "@/lib/utils";
import { NavMenu } from "./NavMenu";

interface DesktopNavbarProps {
  onSubmenuOpenChange?: (open: boolean) => void;
  isCollapsed: boolean;
  onExpand: () => void;
}

export function DesktopNavbar({
  onSubmenuOpenChange,
  isCollapsed,
  onExpand,
}: DesktopNavbarProps) {
  return (
    <>
      {/* Nav links — hidden below lg:, collapses on scroll */}
      <div
        className={cn(
          "hidden overflow-hidden lg:block",
          "transition-[max-width,opacity] duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)]",
          isCollapsed ? "max-w-0 opacity-0" : "max-w-[600px] opacity-100"
        )}
      >
        <NavMenu onOpenChange={onSubmenuOpenChange} />
      </div>

      {/* Right-side actions — hidden below lg: */}
      <FlexRow
        className={cn(
          "hidden items-center gap-4 lg:flex",
          isCollapsed ? "rounded-full px-4 py-2" : "",
          isCollapsed && FROSTED_SURFACE
        )}
      >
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
        <Button variant={isCollapsed ? "rounded" : "default"} size="lg">
          Get Started
        </Button>

        {/* Hamburger — only shown while collapsed, brings the full navbar back */}
        <button
          type="button"
          aria-label="Show navigation menu"
          onClick={onExpand}
          className={cn(
            "bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-full",
            "transition-[max-width,opacity,transform] duration-300 ease-[cubic-bezier(0.165,0.84,0.44,1)]",
            "overflow-hidden",
            isCollapsed
              ? "max-w-10 scale-100 opacity-100"
              : "pointer-events-none max-w-0 scale-75 opacity-0"
          )}
        >
          <Menu className="size-5" />
        </button>
      </FlexRow>
    </>
  );
}
