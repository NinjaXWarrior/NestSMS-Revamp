"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "@/components/common/icon";
import featuresData from "@/constants/bulk-sms-features.json";
import { cn } from "@/lib/utils";
import { Text } from "../common/layout";

// Register GSAP plugins safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Types ---
interface BulkSmsFeature {
  id: string;
  cardTitle?: string;
  previewImage: string;
  previewBackground: string;
  icon: string;
  title: string;
  description: string;
}

export default function BulkSmsFeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const features = featuresData as BulkSmsFeature[];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const viewport = track.parentElement;
    if (!viewport) return;

    // How much horizontal movement is needed
    const getScrollAmount = () => track.scrollWidth - viewport.clientWidth;

    // Extra scroll distance (in pixels) to hold after finishing
    // Adjust this value to change the pause length (≈1s at normal scroll speed)
    const holdDistance = 100;

    // Initial position
    gsap.set(track, { x: 0 });

    const st = ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: () => `+=${getScrollAmount() + holdDistance}`,
      scrub: 2,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      onUpdate: self => {
        const scrollAmount = getScrollAmount();
        const total = scrollAmount + holdDistance;

        // Map overall progress (0→1) to the movement phase only
        const moveProgress = Math.min(
          (self.progress * total) / scrollAmount,
          1
        );
        gsap.set(track, { x: -scrollAmount * moveProgress });
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col justify-center bg-white py-12"
    >
      <div className="mb-8 w-full shrink-0">
        <Text
          as="h2"
          variant="heading2"
          weight="bold"
          className="text-slate-900"
        >
          Powerful Bulk SMS Features
        </Text>
      </div>

      {/* Horizontal Cards Viewport & Track */}
      <div className="w-full overflow-visible">
        <div
          ref={trackRef}
          className="flex gap-6 will-change-transform md:gap-8 lg:gap-10"
        >
          {features.map(feature => (
            <div
              key={feature.id}
              className="flex w-[320px] shrink-0 flex-col gap-6 sm:w-[420px] lg:w-[480px]"
            >
              {/* Card Preview Area */}
              <div
                className={cn(
                  "relative flex h-[280px] w-full flex-col overflow-hidden rounded-[2rem] p-6 sm:h-[320px] sm:p-8 lg:h-[340px]",
                  feature.previewBackground
                )}
              >
                {feature.cardTitle && (
                  <Text
                    as="h3"
                    variant="heading4"
                    weight="bold"
                    className="relative z-10 text-slate-900"
                  >
                    {feature.cardTitle}
                  </Text>
                )}

                {/* Preview Mockup Image */}
                <div className="relative mt-auto h-full w-full">
                  <Image
                    src={feature.previewImage}
                    alt={feature.title}
                    fill
                    className="object-contain object-bottom"
                    sizes="(max-width: 768px) 320px, 480px"
                  />
                </div>
              </div>

              {/* Bottom Card Meta Details */}
              <div className="flex flex-col gap-2.5 pr-2">
                <div className="flex items-center gap-2.5">
                  <Icon
                    name={feature.icon}
                    className="h-5 w-5 shrink-0 text-slate-800"
                  />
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
