"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/constants/about-us";
import { Container } from "../common/layout";
import TestimonialCarousel from "../reusable/Testimonials";
import { JourneyCardContent } from "./JourneyCardContent";
import { JourneySectionHeading } from "./JourneySectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function DesktopJourneyStack() {
  const journeySectionRef = useRef<HTMLDivElement | null>(null);
  const journerCardRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = journerCardRef.current;
    const total = cards.length;
    if (!total || !journeySectionRef.current) return;

    // Store cleanup so we can call it on unmount
    let ctx: gsap.Context | null = null;

    // Small delay to ensure Lenis is fully initialized
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // Initial stacking positions
        cards.forEach((card, i) => {
          gsap.set(card, {
            top: `${i * 1}rem`,
            scale: 1 + i * 0.05,
            y: 0,
            rotate: 0,
            opacity: 1,
            zIndex: i + 1,
            transformOrigin: "50% 0%",
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: journeySectionRef.current,
            start: "top top",
            end: () => `+=${(total - 1) * window.innerHeight * 0.9}`,
            scrub: true,
            pin: true,
            pinSpacing: true,
            anticipatePin: 0,
            invalidateOnRefresh: true,
          },
        });

        const frontSlotTop = (total - 1) * 1.5;
        const frontSlotScale = 1 + (total - 1) * 0.05;

        for (let step = 0; step < total - 1; step++) {
          const frontIndex = total - 1 - step;
          const label = step;

          tl.to(
            cards[frontIndex],
            {
              top: `${frontSlotTop}rem`,
              y: "+=400%",
              rotate: frontIndex % 2 === 0 ? -8 : 8,
              scale: frontSlotScale * 0.9,
              duration: 1,
              ease: "power2.inOut",
            },
            label,
          );

          // Scale all cards behind the front one to their new positions
          for (let j = 0; j < frontIndex; j++) {
            const targetSlot = j + step + 1;
            tl.to(
              cards[j],
              {
                scale: 1 + targetSlot * 0.05,
                duration: 1,
                ease: "power2.inOut",
              },
              label,
            );
          }
        }
      }, journeySectionRef);
    }, 100);

    return () => {
      clearTimeout(timer);
      // Properly revert the GSAP context to kill all ScrollTriggers & tweens
      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  return (
    <section className="hidden overflow-hidden lg:block" id="our-story">
      <div ref={journeySectionRef} className="relative overflow-visible py-6 sm:pt-6">
        <JourneySectionHeading />

        <div className="relative mx-auto flex w-full flex-col gap-8 lg:min-h-[80vh] 2xl:min-h-[65vh]!">
          {JOURNEY_MILESTONES.map((data, i) => (
            <div
              key={data.id}
              ref={(el) => {
                if (el) journerCardRef.current[i] = el;
              }}
              className="absolute z-10 w-full will-change-transform"
            >
              <div className="lg:max-w- relative mx-auto w-full lg:px-6">
                <JourneyCardContent data={data} index={i} />
              </div>
            </div>
          ))}
        </div>

        <Container className="overflow-hidden">
          <TestimonialCarousel />
        </Container>
      </div>
    </section>
  );
}
