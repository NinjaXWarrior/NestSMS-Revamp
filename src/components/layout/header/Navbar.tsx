"use client";

import Image from "next/image";
import Link from "next/link";
import ChristmasNavLogo from "@/components/christmas/ChristmasNavLogo";
import { CHRISTMAS_ENABLED } from "@/components/christmas/config";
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
import { TopBar } from "./TopBar";

export default function Navbar({ className }: NavbarProps): React.JSX.Element {
  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-[110]">
      <TopBar />
      <Container
        className={cn(
          "site-nav flex justify-center",
          "pointer-events-none max-lg:bg-[#FFFFFFB3] max-lg:backdrop-blur-lg max-lg:backdrop-saturate-150",
          "md:m-2 md:rounded-lg lg:mt-2",
          className,
        )}
      >
        <FlexRow
          className={cn(
            // Base layout and styling
            "site-nav-bar w-full items-center justify-between py-2 lg:mt-2 lg:rounded-lg lg:py-0",
            "bg-transparent",
            FROSTED_SURFACE,
            "lg:max-w-full lg:gap-4",
          )}
        >
          <FlexRow
            className={cn(
              "shrink-0 items-center lg:max-w-55 lg:pl-4",
              // The Santa hat pokes above the logo, so the row can't clip.
              CHRISTMAS_ENABLED ? "overflow-visible" : "overflow-hidden",
            )}
          >
            <Link href="/" className="pointer-events-auto relative shrink-0">
              {CHRISTMAS_ENABLED ? (
                <ChristmasNavLogo />
              ) : (
                <>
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
                </>
              )}
            </Link>
          </FlexRow>

          <DesktopNavbar />
          <MobileNavbar />
        </FlexRow>
      </Container>
    </header>
  );
}
