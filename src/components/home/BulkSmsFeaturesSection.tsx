"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "@/components/common/icon";
import { BULK_SMS_FEATURES } from "@/constants/home";
import { Container, FlexColumn, FlexRow, Text } from "../common/layout";
import SocialProofSection from "./SocialProofSection";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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

    const mm = gsap.matchMedia();

    // For screens from lg (1024px) to 2xl (1536px)
    mm.add("(min-width: 1024px) and (max-width: 1535px)", () => {
      const getScrollAmount = () => track.scrollWidth - viewport.clientWidth;

      const holdDistance = 100;
      gsap.set(track, { x: 0 });

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: "top -60vh",
        end: "+=500px",
        scrub: 1,
        anticipatePin: 1,

        onUpdate: (self) => {
          const scrollAmount = getScrollAmount();
          const total = scrollAmount + holdDistance;
          const moveProgress = Math.min((self.progress * total) / scrollAmount, 1);
          gsap.set(track, { x: -scrollAmount * moveProgress });
        },
      });

      return () => {
        st.kill();
        gsap.set(track, { x: 0, clearProps: "transform" });
      };
    });

    // For screens 2xl and above (1536px+)
    mm.add("(min-width: 1536px)", () => {
      const getScrollAmount = () => track.scrollWidth - viewport.clientWidth;

      const holdDistance = 100;
      gsap.set(track, { x: 0 });

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: "top -20%",
        end: "+=500px",
        scrub: 1,
        anticipatePin: 1,

        onUpdate: (self) => {
          const scrollAmount = getScrollAmount();
          const total = scrollAmount + holdDistance;
          const moveProgress = Math.min((self.progress * total) / scrollAmount, 1);
          gsap.set(track, { x: -scrollAmount * moveProgress });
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
  });

  return (
    <>
      <div ref={sectionRef} className="relative">
        <SocialProofSection />
        <Container className="relative flex w-full flex-col justify-center bg-white py-6 sm:py-12">
          <div className="mb-8 w-full shrink-0">
            <Text as="h2" variant="heading2" weight="bold" className="text-slate-900">
              Powerful Bulk SMS Features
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
                        as="h4"
                        variant="paragraphLarge"
                        weight="bold"
                        className="text-xl font-bold text-slate-900"
                      >
                        {feature.title}
                      </Text>
                    </div>

                    <Text
                      variant="paragraphMedium"
                      className="text-lg leading-relaxed text-gray-600"
                    >
                      {feature.description}
                    </Text>
                  </FlexColumn>
                </FlexColumn>
              ))}
            </FlexRow>
          </div>
        </Container>
      </div>
    </>
  );
}
