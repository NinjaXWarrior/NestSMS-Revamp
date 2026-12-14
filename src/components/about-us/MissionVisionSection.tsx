"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flex, FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { MISSION_VISION_CARDS } from "@/constants/about-us";
import { cn } from "@/lib/utils";
import TrustedTeamsSection from "./TrustedTeamsSection";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MissionVisionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const viewport = track.parentElement;
    if (!viewport) return;

    const mm = gsap.matchMedia();

    // For screens from lg (1024px) to 2xl (1536px)
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const getScrollAmount = () => track.scrollWidth - viewport.clientWidth + 200;

      gsap.set(track, { x: 0 });

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: "top 5%",
        end: "+=500px",
        scrub: 1,
        anticipatePin: 1,

        onUpdate: (self) => {
          const scrollAmount = getScrollAmount();
          gsap.set(track, { x: -scrollAmount * self.progress });
        },
      });

      return () => {
        st.kill();
        gsap.set(track, { x: 0, clearProps: "transform" });
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative py-6 sm:py-12">
      <div className="w-full overflow-visible px-[6%]">
        <Flex
          ref={trackRef}
          className="gap-6 will-change-transform lg:w-max lg:flex-row! lg:flex-nowrap!"
          style={{ scrollbarWidth: "none" }}
        >
          {MISSION_VISION_CARDS.map((card, index) => (
            <Flex
              key={card.id}
              className={cn(
                "max-w-5xl min-w-[55%] flex-col flex-nowrap items-center justify-between rounded-[11px] p-4 sm:p-8 lg:w-225 lg:flex-row lg:gap-10 2xl:w-[60%]! 2xl:min-w-[50%]",
                card.surfaceClassName,
              )}
            >
              <FlexColumn className="gap-4 lg:max-w-[60%]! lg:gap-6">
                <FlexRow className="items-start justify-between gap-4">
                  <Text as="h2" variant="heading3" weight="bold" className="text-slate-900">
                    {card.eyebrow}
                  </Text>

                  <Text
                    variant="paragraphXXLarge"
                    weight="bold"
                    className="lg:hidden lg:text-[40px]!"
                    aria-hidden="true"
                  >
                    {`0${index + 1}`}
                  </Text>
                </FlexRow>
                <Text
                  as="h3"
                  variant="paragraphXLarge"
                  weight="semibold"
                  className="text-base leading-snug! font-medium text-slate-900 sm:text-2xl! sm:font-semibold lg:max-w-md"
                >
                  {card.heading}
                </Text>
                <Text
                  variant="paragraphMedium"
                  weight={"medium"}
                  className="text-base leading-relaxed! text-[#374151] sm:text-lg! lg:text-xl!"
                >
                  {card.description}
                </Text>
                <Flex className="cursor-pointer">
                  <Button
                    variant="rounded"
                    href={card.ctaHref}
                    iconPosition="end"
                    className="self-start"
                  >
                    {card.ctaLabel}
                  </Button>
                  <div className="bg-primary-gradient flex size-10 items-center justify-center rounded-full text-white">
                    <Icon icon={"ci:arrow-up-right-lg"} className="size-5" />
                  </div>
                </Flex>
              </FlexColumn>

              <div className="mt-8 w-full lg:mt-0">
                <div className="hidden pb-6 lg:flex lg:justify-end">
                  <Text
                    variant="paragraphXXLarge"
                    weight="bold"
                    className="lg:text-[40px]!"
                    aria-hidden="true"
                  >
                    {`0${index + 1}`}
                  </Text>
                </div>
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-lg lg:max-w-md"
                  style={{ position: "relative" }}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </Flex>
          ))}
        </Flex>
      </div>

      <TrustedTeamsSection />
    </div>
  );
}
