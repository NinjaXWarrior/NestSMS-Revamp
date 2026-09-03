"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CARDS } from "@/constants/home";
import { FeatureCardContent } from "./FeatureCardContent";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function DesktopCardStack() {
  const bulkSmmSectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    const total = cards.length;
    if (!total) return;

    // Small delay to ensure Lenis is fully initialized
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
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
            trigger: bulkSmmSectionRef.current,
            start: "top top",
            end: () => `+=${(total - 1) * window.innerHeight * 0.9}`,
            scrub: true, // Use true instead of 1 for immediate sync
            pin: true,
            anticipatePin: 0, // Reduce to 0 for better Lenis compatibility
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
              y: "+=200%",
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
      }, bulkSmmSectionRef);

      return () => ctx.revert();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="max-h-[800vh] overflow-hidden">
      <div ref={bulkSmmSectionRef} className="relative overflow-visible py-6 sm:py-12">
        <SectionHeading />

        <div className="relative mx-auto flex min-h-[66vh] w-full flex-col gap-8">
          {CARDS.map((data, i) => (
            <div
              key={data.tag}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className="absolute z-10 w-full will-change-transform"
            >
              <div className="relative mx-auto w-full max-w-5xl px-6">
                <FeatureCardContent data={data} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
