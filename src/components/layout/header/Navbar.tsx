import Image from "next/image";
import Link from "next/link";
import {
  NavbarProps,
  NEST_SMS_DESKTOP_LOGO_SRC,
  NEST_SMS_MOBILE_LOGO_SRC,
} from "@/constants/navbar";
import { cn } from "@/lib/utils";
import { DesktopNavbar } from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";
import { TopBar } from "./TopBar";

// Fixed (not position: sticky) because every page hero already pads for an overlaying header.
export default function Navbar({ className }: NavbarProps): React.JSX.Element {
  return (
    <header className={cn("fixed inset-x-0 top-0 z-[110]", className)}>
      <TopBar />
      {/* Solid, not frosted: a see-through bar shows content smearing through and flickers on scroll. */}
      <div className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Main"
          className="container mx-auto flex items-center justify-between gap-4 px-4 py-2 lg:py-0"
        >
          <Link href="/" className="shrink-0">
            <Image
              src={NEST_SMS_DESKTOP_LOGO_SRC}
              alt="Nest SMS Logo"
              width={744}
              height={112}
              loading="eager"
              sizes="186px"
              className="hidden h-7 w-auto lg:block"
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

          <DesktopNavbar />
          <MobileNavbar />
        </nav>
      </div>
    </header>
  );
}
