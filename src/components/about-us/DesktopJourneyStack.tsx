import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/constants/about-us";
import { Container } from "../common/layout";
import TestimonialCarousel from "../reusable/Testimonials";
import { JourneyCardContent } from "./JourneyCardContent";
import { JourneySectionHeading } from "./JourneySectionHeading";

// gsap.registerPlugin(ScrollTrigger);

export function DesktopJourneyStack() {
  // const journeySectionRef = useRef<HTMLDivElement | null>(null);
  // const journerCardRef = useRef<HTMLDivElement[]>([]);

  // useEffect(() => {
  //   const cards = journerCardRef.current;
  //   const total = cards.length;
  //   if (!total || !journeySectionRef.current) return;

  //   let ctx: gsap.Context | null = null;

  //   const timer = setTimeout(() => {
  //     ctx = gsap.context(() => {
  //       cards.forEach((card, i) => {
  //         gsap.set(card, {
  //           top: `${i * 1}rem`,
  //           scale: 1 + i * 0.05,
  //           y: 0,
  //           rotate: 0,
  //           opacity: 1,
  //           zIndex: i + 1,
  //           transformOrigin: "50% 0%",
  //         });
  //       });

  //       const tl = gsap.timeline({
  //         scrollTrigger: {
  //           trigger: journeySectionRef.current,
  //           start: "top top",
  //           end: () => `+=${(total - 1) * window.innerHeight * 0.9}`,
  //           scrub: true,
  //           pin: true,
  //           pinSpacing: true,
  //           anticipatePin: 0,
  //           invalidateOnRefresh: true,
  //         },
  //       });

  //       const frontSlotTop = (total - 1) * 1.5;
  //       const frontSlotScale = 1 + (total - 1) * 0.05;

  //       for (let step = 0; step < total - 1; step++) {
  //         const frontIndex = total - 1 - step;
  //         const label = step;

  //         tl.to(
  //           cards[frontIndex],
  //           {
  //             top: `${frontSlotTop}rem`,
  //             y: "+=400%",
  //             rotate: frontIndex % 2 === 0 ? -8 : 8,
  //             scale: frontSlotScale * 0.9,
  //             duration: 1,
  //             ease: "power2.inOut",
  //           },
  //           label,
  //         );

  //         for (let j = 0; j < frontIndex; j++) {
  //           const targetSlot = j + step + 1;
  //           tl.to(
  //             cards[j],
  //             {
  //               scale: 1 + targetSlot * 0.05,
  //               duration: 1,
  //               ease: "power2.inOut",
  //             },
  //             label,
  //           );
  //         }
  //       }
  //     }, journeySectionRef);
  //   }, 100);

  //   return () => {
  //     clearTimeout(timer);
  //     if (ctx) {
  //       ctx.revert();
  //     }
  //   };
  // }, []);

  return (
    <section className="mt-4 overflow-hidden" id="our-story">
      <div className="relative container">
        <JourneySectionHeading />

        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8">
          {JOURNEY_MILESTONES.map((data, i) => (
            <div
              key={data.id}
              // ref={(el) => {
              //   if (el) journerCardRef.current[i] = el;
              // }}
              className="z-10 w-full will-change-transform"
            >
              <div className="relative mx-auto w-full lg:max-w-6xl lg:px-6">
                <JourneyCardContent data={data} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Container className="overflow-hidden">
        <TestimonialCarousel />
      </Container>
    </section>
  );
}
