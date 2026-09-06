"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flex, FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { MISSION_VISION_CARDS } from "@/constants/about";
import { cn } from "@/lib/utils";
import SocialProofSection from "../home/SocialProofSection";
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
    mm.add("(min-width: 1024px) and (max-width: 1535px)", () => {
      const getScrollAmount = () => track.scrollWidth - viewport.clientWidth + 200;

      gsap.set(track, { x: 0 });

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: "top -38%",
        end: "+=1000px",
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

    // For screens 2xl and above (1536px+)
    mm.add("(min-width: 1536px)", () => {
      const getScrollAmount = () => track.scrollWidth * 1.1 - viewport.clientWidth;

      gsap.set(track, { x: 0 });

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: "top -5%",
        end: "+=800px",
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
          gap={8}
          className="will-change-transform lg:w-max lg:flex-row! lg:flex-nowrap!"
          style={{ scrollbarWidth: "none" }}
        >
          {MISSION_VISION_CARDS.map((card, index) => (
            <Flex
              key={card.id}
              className={cn(
                "max-w-5xl min-w-[55%] flex-col flex-nowrap items-center justify-between rounded-2xl p-8 md:rounded-[2rem] lg:w-225 lg:flex-row 2xl:w-[60%]! 2xl:min-w-[50%]",
                card.surfaceClassName,
              )}
              gap={16}
            >
              <FlexColumn gap={4}>
                <FlexRow className="items-start justify-between" gap={4}>
                  <Text as="h2" variant="heading3" weight="bold" className="text-slate-900">
                    {card.eyebrow}
                  </Text>
                </FlexRow>
                <Text
                  as="h3"
                  variant="paragraphXLarge"
                  weight="semibold"
                  className="max-w-sm text-slate-900"
                >
                  {card.heading}
                </Text>
                <Text
                  variant="paragraphMedium"
                  weight={"medium"}
                  className="leading-relaxed text-slate-600"
                >
                  {card.description}
                </Text>
                <Button
                  variant="rounded"
                  size="md"
                  href={card.ctaHref}
                  icon="lucide:arrow-right"
                  iconPosition="end"
                  className="self-start"
                >
                  {card.ctaLabel}
                </Button>
              </FlexColumn>

              <div className="w-full">
                <div className="flex pb-6 lg:justify-end">
                  <Text variant="paragraphXXLarge" weight="bold" className="" aria-hidden="true">
                    {`0${index + 1}`}
                  </Text>
                </div>
                <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-2xl">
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
