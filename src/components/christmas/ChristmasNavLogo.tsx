"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SnowCappedLogo, type SnowCappedLogoApi } from "@/components/ui/snow-capped-logo";
import { NEST_SMS_DESKTOP_LOGO_SRC, NEST_SMS_MOBILE_LOGO_SRC } from "@/constants/navbar";

// While the navbar sits over the hero image it turns to clear glass, like the "Explore Features"
// button: see-through white, a thin slate edge, and the normal dark text.
const CSS =
  "@media (width >= 64rem){.site-header[data-over-photo] .site-nav-bar{background-color:rgb(255 255 255/.3)!important;box-shadow:0 0 0 1px rgb(203 213 225/.7)!important}}" +
  // Phones only: on desktop .site-nav is just the wrapper around the bar.
  "@media (width < 64rem){.site-header[data-over-photo] .site-nav{background-color:rgb(255 255 255/.3)!important;box-shadow:0 1px 0 rgb(203 213 225/.7)}}";

/** One logo with snow settling on its top edges. The canvas is wider than the logo (the snow
 *  engine caps a logo at 62% of its box) and taller (room for the snow), pinned bottom-left. */
export function SnowLogo({
  src,
  boxWidth,
  logoWidth,
  light,
  apiRef,
  height = 40,
}: {
  src: string;
  boxWidth: number;
  logoWidth: number;
  /** On the light bar pure white snow vanishes, so it gets a cooler blue-grey body. */
  light: boolean;
  apiRef: { current: SnowCappedLogoApi | null };
  /** Canvas height; the logo comes out at 70% of it. */
  height?: number;
}) {
  const api = apiRef;
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0"
      style={{ width: boxWidth, height }}
    >
      <SnowCappedLogo
        key={src}
        src={src}
        alt="Nest SMS Logo"
        interactive={false}
        ground={false}
        intensity={0}
        logoSize={0.7}
        logoBase={1}
        logoX={logoWidth / 2 / boxWidth}
        maxDepth={0.3}
        initial={0.6}
        rate={0.15}
        snowLight={light ? "rgb(226 234 248)" : "rgb(255 255 255)"}
        snowShade={light ? "rgb(126 152 208)" : "rgb(196 210 236)"}
        apiRef={api}
        onFull={() => {
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => api.current?.shake(), 2500);
        }}
      />
    </div>
  );
}

/** The navbar logo for Christmas: a Santa hat and snow on the letters; also turns the bar to glass
 *  over the hero image. */
export default function ChristmasNavLogo() {
  const pathname = usePathname();
  const desktopApi = useRef<SnowCappedLogoApi | null>(null);
  const mobileApi = useRef<SnowCappedLogoApi | null>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const photo = document.querySelector<HTMLElement>("[data-xmas-photo]");
    if (!header || !photo) return;
    const update = () => {
      const r = photo.getBoundingClientRect();
      // Switch back to the frosted bar a little before the image ends.
      const over = r.top + r.height * 0.7 > header.getBoundingClientRect().bottom;
      header.toggleAttribute("data-over-photo", over);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      header.removeAttribute("data-over-photo");
    };
  }, [pathname]);

  return (
    // Clicking the logo knocks the snow off; the click still reaches the home link.
    <span
      className="contents"
      onClick={() => {
        desktopApi.current?.shake();
        mobileApi.current?.shake();
      }}
    >
      <style>{CSS}</style>
      {/* Desktop wordmark, 186 x 28 */}
      <span className="relative hidden h-7 w-[186px] lg:block">
        <SnowLogo
          src={NEST_SMS_DESKTOP_LOGO_SRC}
          boxWidth={300}
          logoWidth={186}
          light
          apiRef={desktopApi}
        />
      </span>
      {/* Mobile icon, 47 x 28 */}
      <span className="relative block h-7 w-[47px] lg:hidden">
        <SnowLogo
          src={NEST_SMS_MOBILE_LOGO_SRC}
          boxWidth={80}
          logoWidth={47}
          light
          apiRef={mobileApi}
        />
      </span>
      <Image
        src="/images/christmas/santa-hat.webp"
        alt=""
        width={160}
        height={212}
        sizes="24px"
        className="pointer-events-none absolute -top-[13px] -left-[7px] z-10 w-[22px] -rotate-[28deg]"
      />
    </span>
  );
}
