"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { TRUSTED_BRANDS } from "@/constants/trusted-brands";
import { cn } from "@/lib/utils";
import { Container, Text } from "../common/layout";
import "./trusted-brands.css";

// --- Types ---
interface TrustedBrand {
  id: string;
  name: string;
  logo: string;
  className?: string;
}

export default function TrustedBrandsSection({
  title = "Trusted By Hundreds of Businesses Across Nepal",
  containerClassName = "",
  cardClassName = "",
  pillClassName = "",
  headerContainerClassName = "",
  rootClassName = "",
  SLICE = 9,
  titleClassName = "",
  marquee = false,
}: {
  title?: React.ReactNode;
  containerClassName?: string;
  cardClassName?: string;
  pillClassName?: string;
  headerContainerClassName?: string;
  slide?: number;
  rootClassName?: string;
  SLICE?: number;
  titleClassName?: string;
  marquee?: boolean;
}) {
  const [isPaused, setIsPaused] = useState(false);
  const visibleBrands = (TRUSTED_BRANDS as TrustedBrand[]).slice(0, SLICE);

  const renderBrandCard = (brand: TrustedBrand, key: string, isDuplicate = false) => (
    <div
      key={key}
      aria-hidden={isDuplicate || undefined}
      className={cn(
        "min-w-0 flex-[0_0_auto] shrink-0 rounded-full",
        isDuplicate && "brands-marquee-dup",
        cardClassName,
      )}
    >
      {/* Brand Logo Pill */}
      <div
        className={cn(
          "flex h-13 w-23 shrink-0 items-center justify-center rounded-[2rem] bg-white shadow transition-[transform,box-shadow] duration-300 ease-out min-[1900px]:w-35 sm:h-16 sm:w-40 sm:shadow-[-1px_2px_2px_#00000025] lg:w-32",
          marquee && "hover:-translate-y-0.5 hover:shadow-md",
          pillClassName,
        )}
      >
        <div className="relative flex h-full w-full items-center justify-center">
          <Image
            src={brand.logo}
            alt={isDuplicate ? "" : `${brand.name} logo`}
            height={60}
            width={135}
            quality={50}
            className={cn("object-contain object-center px-4 xl:px-6", brand.className)}
            sizes="(max-width: 640px) 92px, (max-width: 1024px) 160px, 128px"
          />
        </div>
      </div>
    </div>
  );

  return (
    <Container fluid={true} as="section" className={cn("py-6 sm:py-12 sm:pt-20", rootClassName)}>
      {/* Heading */}
      <div
        className={cn(
          "mb-5 flex items-center justify-center gap-2.5 min-[1900px]:mb-6",
          headerContainerClassName,
        )}
      >
        <Text
          as="h2"
          variant="heading4"
          weight="medium"
          className={cn("text-center text-[#404C5D]", titleClassName)}
        >
          {title}
        </Text>
        {marquee && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Play brand logos marquee" : "Pause brand logos marquee"}
            className="hidden size-7 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 motion-safe:inline-flex"
          >
            {isPaused ? (
              <Play className="size-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Carousel Viewport */}
      {marquee ? (
        <div className="brands-marquee-viewport w-full overflow-hidden py-2">
          <div className="brands-marquee-track" data-paused={isPaused ? "true" : undefined}>
            <div className="brands-marquee-group flex shrink-0 items-center gap-3 pr-3 sm:gap-5 sm:pr-5">
              {visibleBrands.map((brand) => renderBrandCard(brand, `a1-${brand.id}`, false))}
              {visibleBrands.map((brand) => renderBrandCard(brand, `a2-${brand.id}`, true))}
            </div>
            <div
              aria-hidden="true"
              className="brands-marquee-group brands-marquee-dup flex shrink-0 items-center gap-3 pr-3 sm:gap-5 sm:pr-5"
            >
              {visibleBrands.map((brand) => renderBrandCard(brand, `b1-${brand.id}`, true))}
              {visibleBrands.map((brand) => renderBrandCard(brand, `b2-${brand.id}`, true))}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full overflow-hidden">
          <div
            className={cn(
              "mx-auto flex flex-wrap items-center justify-evenly gap-2 pb-2 sm:gap-4 lg:justify-center",
              containerClassName,
            )}
          >
            {visibleBrands.map((brand) => renderBrandCard(brand, brand.id, false))}
          </div>
        </div>
      )}
    </Container>
  );
}
