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
    if (!total || !bulkSmmSectionRef.current) return;

    // Store cleanup so we can call it on unmount
    let ctx: gsap.Context | null = null;

    // Small delay to ensure Lenis is fully initialized
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // Initial stacking positions (responsive top offset)
        const initMm = gsap.matchMedia();
        initMm.add("(min-width: 1910px)", () => {
          cards.forEach((card, i) => {
            gsap.set(card, {
              top: `${i * 2}rem`,
              scale: 1 + i * 0.05,
              y: 0,
              rotate: 0,
              opacity: 1,
              zIndex: i + 1,
              transformOrigin: "50% 0%",
            });
          });
        });
        initMm.add("(max-width: 1909px)", () => {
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
        });

        // Responsive start position: large screens get offset, smaller ones pin at top
        const mm = gsap.matchMedia();

        const createTimeline = (startPosition: string) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: bulkSmmSectionRef.current,
              start: startPosition,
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
                y: "+=500%",
                rotate: frontIndex % 2 === 0 ? -8 : 8,
                scale: frontSlotScale * 0.9,
                duration: 1,
                ease: "power2.inOut",
                delay: 0.5,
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
                  delay: 0.5,
                },
                label,
              );
            }
          }
        };

        mm.add("(min-width: 1024px)", () => {
          createTimeline("top top");
          return () => {}; // Cleanup for this breakpoint
        });
      }, bulkSmmSectionRef);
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
    <section className="min-h-screen overflow-hidden">
      <div
        ref={bulkSmmSectionRef}
        className="relative flex flex-col justify-center py-6 sm:py-8 lg:min-h-screen 2xl:min-h-[85vh]!"
      >
        <SectionHeading />

        {/* The front card is drawn at 115% (scale 1 + 3 * 0.05), so cap the stack at 86vw to
            keep it on screen on narrow desktops; at >= 1280px the 1100px cap wins as before. */}
        <div className="relative z-99 mx-auto flex w-full max-w-[min(68.75rem,86vw)] flex-col gap-8 pb-12 lg:min-h-115! 2xl:min-h-[50vh]! 2xl:max-w-300">
          {CARDS.map((data, i) => (
            <div
              key={data.tag}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className={`z-99 min-h-100 w-full overflow-hidden text-left will-change-transform ${
                i === 0 ? "relative" : "absolute top-0"
              }`}
            >
              <div className="relative mx-auto w-full px-6">
                <FeatureCardContent data={data} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
