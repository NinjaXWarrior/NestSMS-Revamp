"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CARDS } from "@/constants/home";
import { Text } from "../common/layout";

gsap.registerPlugin(ScrollTrigger);

export default function BulkSmsStack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    const total = cards.length;
    if (!total) return;

    const ctx = gsap.context(() => {
      // Base stacked state — matches your original inline style values.
      // zIndex here is set ONCE and never touched again: index i+1 is
      // already the correct front-to-back order for every state of
      // the animation, so no runtime z-index swapping is needed.
      cards.forEach((card, i) => {
        gsap.set(card, {
          top: `${i * 1}rem`,
          scale: 1 + i * 0.05, // grows with i (front card = largest)
          y: 0,
          rotate: 0,
          opacity: 1,
          zIndex: i + 1,
          transformOrigin: "50% 0%",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${(total - 1) * window.innerHeight * 0.9}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // markers: true,
        },
      });

      const frontSlotTop = (total - 1) * 1.5;
      const frontSlotScale = 1 + (total - 1) * 0.05;

      // step 0..total-2: at each step, the card CURRENTLY at the front
      // (highest original index still in the stack) falls away, and
      // every card behind it grows up by one slot to close the gap.
      for (let step = 0; step < total - 1; step++) {
        const frontIndex = total - 1 - step; // original array index at front right now
        const label = step;

        // the falling card is always at the front slot right before it falls
        tl.to(
          cards[frontIndex],
          {
            top: `${frontSlotTop}rem`, // stays fixed at front slot as it starts falling
            y: "+=200%",
            rotate: frontIndex % 2 === 0 ? -8 : 8,
            scale: frontSlotScale * 0.9,
            duration: 1,
            ease: "power2.inOut",
          },
          label,
        );

        // remaining cards each move up one slot (grow bigger, move further down)
        for (let j = 0; j < frontIndex; j++) {
          const targetSlot = j + step + 1;
          tl.to(
            cards[j],
            {
              // top: `${targetSlot * 1.5}rem`,
              scale: 1 + targetSlot * 0.05,
              duration: 1,
              ease: "power2.inOut",
            },
            label,
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="max-h-[800vh] overflow-hidden">
      <div ref={sectionRef} className="relative overflow-visible py-12">
        <div className="px-6 pb-10 text-center">
          <Text
            as="h2"
            variant={"heading2"}
            className="mb-2 text-[clamp(30px,4.4vw,50px)] leading-tight font-bold tracking-tight text-[#1a2540]"
          >
            Types of Bulk SMS You Can Send in Nepal
          </Text>

          <p className="m-0 text-[18px] text-[#5b6478]">
            Send every type of message your business needs across all of Nepal.
          </p>
        </div>

        <div className="relative mx-auto flex min-h-[66vh] w-full flex-col gap-8">
          {CARDS.map((data, i) => (
            <div
              key={data.tag}
              ref={(el) => {
                if (el) {
                  cardsRef.current[i] = el;
                }
              }}
              className="absolute z-10 w-full will-change-transform"
            >
              <div className="relative mx-auto w-full max-w-5xl px-6">
                <div
                  className={`relative grid w-full grid-cols-1 items-center gap-8 rounded-[22px] md:grid-cols-[1.05fr_0.95fr] ${
                    i % 2 !== 0
                      ? "bg-[linear-gradient(180deg,#AACEFF_-34.5%,#FFF8EB_99.95%)]"
                      : "bg-[#0842C5] text-white"
                  } min-h-105 overflow-hidden p-9 text-left md:p-6`}
                >
                  {/* --------------------------------
                    Left Content
                -------------------------------- */}

                  <div className="p-4 md:p-6 lg:p-8 xl:p-12 2xl:p-16">
                    <div className="mb-5 flex gap-1.5">
                      {[...Array(i + 1)].map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 w-4 rounded-sm ${i % 2 === 0 ? "bg-white" : "bg-[#1a2540]"} `}
                        />
                      ))}
                    </div>

                    <span
                      className={`mb-5 inline-block rounded-full border-[1.4px] px-4 py-1.5 text-[13px] font-semibold ${i % 2 === 0 ? "border-white text-white" : "border-[#1a2540] text-[#1a2540]"} `}
                    >
                      {data.tag}
                    </span>

                    <Text
                      as="h3"
                      variant={"heading3"}
                      className={`mb-4 max-w-105 lg:text-[30px] ${i % 2 === 0 ? "text-white" : "text-black"} leading-[1.18] font-semibold!`}
                    >
                      {data.title}
                    </Text>

                    <p className="mb-7 max-w-120 text-lg leading-relaxed">{data.desc}</p>

                    <a
                      href="#"
                      className={`inline-block w-full rounded-[10px] px-7 py-3 text-center text-sm font-semibold no-underline ${i % 2 === 0 ? "bg-white text-[#0284C7] hover:bg-[#f0f0f0]" : "bg-[#0284C7] text-white hover:bg-[#0269b3]"} `}
                    >
                      {data.cta}
                    </a>
                  </div>

                  {/* --------------------------------
                    Phone
                -------------------------------- */}

                  <div className="relative flex h-full items-center justify-center">
                    <div className="mt-1.5 flex h-[320px] w-[170px] flex-col items-center rounded-[24px] bg-[#0e1320] px-4 py-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] md:mt-0 md:h-[350px] md:w-[180px]">
                      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#4a5169] text-xl text-[#c9cede]">
                        ☺
                      </div>

                      <div className="mb-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-bold tracking-wider text-[#e8eaf1]">
                        {data.sender}
                      </div>

                      <div className="mb-auto pt-1 text-[10.5px] text-[#6b7180]">{data.time}</div>

                      <div className="max-w-[88%] self-start rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-[4px] bg-[#e9ebf2] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#1a2540] shadow-[0_4px_10px_rgba(0,0,0,0.25)]">
                        {data.msg}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
