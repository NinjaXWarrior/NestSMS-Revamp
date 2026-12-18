"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import XmasDecor from "@/components/christmas/XmasDecor";
import Icon from "@/components/common/icon";
import SmoothScroll from "@/components/providers/smooth-scroll";
import { BULK_SMS_FEATURES } from "@/constants/home";
import { Container, FlexColumn, FlexRow, Text } from "../common/layout";
import HowItWorksWorkflow from "./how-it-works/HowItWorksWorkflow";

export default function BulkSmsFeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const features = BULK_SMS_FEATURES;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const viewport = track.parentElement;
    if (!viewport) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const sectionElement = section;
    const trackElement = track;
    const viewportElement = viewport;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function initializeDesktopAnimation() {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      const gsap = gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const getScrollAmount = () => trackElement.scrollWidth - viewportElement.clientWidth;

        const holdDistance = 100;
        gsap.set(trackElement, { x: 0 });

        const st = ScrollTrigger.create({
          trigger: sectionElement,
          pin: true,
          start: "top 1%",
          end: "+=900px",
          scrub: 1,
          anticipatePin: 1,

          onUpdate: (self) => {
            const scrollAmount = getScrollAmount();
            const total = scrollAmount + holdDistance;
            const moveProgress = Math.min((self.progress * total) / scrollAmount, 1);
            gsap.set(trackElement, { x: -scrollAmount * moveProgress });
          },
        });

        return () => {
          st.kill();
          gsap.set(trackElement, { x: 0, clearProps: "transform" });
        };
      });

      cleanup = () => {
        mm.revert();
      };
    }

    void initializeDesktopAnimation();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <SmoothScroll>
      <div ref={sectionRef} className="relative">
        <Container className="relative z-50 flex w-full flex-col justify-center bg-white py-6 sm:py-12">
          <div className="relative mb-8 w-full shrink-0 space-y-1">
            <Text as="h2" variant="heading2" weight="bold" className="text-slate-900">
              Powerful Bulk SMS Features
            </Text>
            <Text as="p" variant="paragraphMedium" weight="semibold" className="text-slate-900">
              Explore powerful features with the best SMS provider in Nepal.
            </Text>
          </div>
          <div className="w-full overflow-visible">
            <FlexRow
              ref={trackRef}
              className="grid grid-cols-1 gap-6 will-change-transform md:grid-cols-2 md:gap-8 lg:flex lg:w-max lg:grid-cols-none lg:gap-10"
            >
              {features.map((feature) => (
                <FlexColumn key={feature.id} className="w-full shrink-0 gap-6 sm:w-full lg:w-120">
                  {/* Card Preview Area */}
                  <div className="relative mt-auto h-full w-full">
                    <Image
                      src={feature.previewImage}
                      alt={feature.title}
                      height={400}
                      width={600}
                      className="object-contain object-bottom"
                      sizes="(max-width: 768px) 320px, 500px"
                    />
                  </div>

                  {/* Bottom Card Meta Details */}
                  <FlexColumn className="gap-2.5 pr-2">
                    <div className="flex items-center gap-2.5">
                      <Icon name={feature.icon} className="h-5 w-5 shrink-0 text-slate-800" />
                      <Text
                        as="h3"
                        variant="paragraphLarge"
                        weight="bold"
                        className="text-xl font-bold text-slate-900"
                      >
                        {feature.title}
                      </Text>
                    </div>

                    <Text
                      variant="paragraphMedium"
                      className="text-lg leading-relaxed text-[#140906]"
                    >
                      {feature.description}
                    </Text>
                  </FlexColumn>
                </FlexColumn>
              ))}
            </FlexRow>
          </div>
        </Container>

        <HowItWorksWorkflow />
      </div>
    </SmoothScroll>
  );
}
