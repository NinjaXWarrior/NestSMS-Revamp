"use client";

import Image from "next/image";
import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import { TRUSTED_BRANDS } from "@/constants/trusted-brands";
import { Container, Text } from "../common/layout";

// --- Types ---
interface TrustedBrand {
  id: string;
  name: string;
  logo: string;
}

export default function TrustedBrandsSection() {
  const brands = TRUSTED_BRANDS as TrustedBrand[];

  // Initialize Embla Carousel with AutoScroll plugin.
  // The breakpoint configuration disables the carousel entirely on lg screens (1024px+).
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      breakpoints: {
        "(min-width: 1024px)": { active: false },
      },
    },
    [
      AutoScroll({
        // playInOut: false,
        speed: 1,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  return (
    <Container as="section" className="overflow-hidden py-12">
      {/* Heading */}
      <div className="mb-8 flex justify-center">
        <Text
          as="h2"
          variant="paragraphXLarge"
          weight="semibold"
          className="text-center text-[#404C5D]"
        >
          Trusted By Hundreds of Businesses Across Nepal
        </Text>
      </div>

      {/* Carousel Viewport */}
      <div className="w-full overflow-hidden" ref={emblaRef}>
        {/* 
          Track: 
          On mobile/tablet, it's an unwrapped flex row (for sliding).
          On desktop (lg+), it wraps and centers its items statically.
        */}
        <div className="flex gap-4 lg:flex-wrap lg:justify-center lg:gap-6">
          {brands.map(brand => (
            <div key={brand.id} className="min-w-0 flex-[0_0_auto] pb-1">
              {/* Brand Logo Pill */}
              <div className="flex h-14 w-36 items-center justify-center rounded-[2rem] bg-white px-6 shadow transition-transform sm:h-16 sm:w-40">
                <div className="relative h-full w-full">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 144px, 160px"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
