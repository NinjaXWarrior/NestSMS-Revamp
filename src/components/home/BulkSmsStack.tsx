"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { CARDS } from "@/constants/home";
import { Text } from "../common/layout";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_QUERY = "(min-width: 1024px)";

type CardData = (typeof CARDS)[number];

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);

    // Add the resize listener immediately
    mql.addEventListener("change", handler);

    // Defer the initial state update to the next frame
    const rafId = requestAnimationFrame(() => {
      setIsDesktop(mql.matches);
      setMounted(true);
    });

    return () => {
      cancelAnimationFrame(rafId);
      mql.removeEventListener("change", handler);
    };
  }, []);

  return { isDesktop, mounted };
}

/* -------------------------------------------------------------------------
 * Shared card content — used for the desktop stacked cards, the mobile
 * "hero" card, and an expanded mobile accordion row, so the markup only
 * has to be maintained in one place.
 * ---------------------------------------------------------------------- */
function FeatureCardContent({ data, index }: { data: CardData; index: number }) {
  const alt = index % 2 !== 0;

  return (
    <div
      className={`relative grid w-full grid-cols-1 items-center gap-8 rounded-[22px] md:grid-cols-[1.05fr_0.95fr] ${
        alt ? "bg-[linear-gradient(180deg,#AACEFF_-34.5%,#FFF8EB_99.95%)]" : "bg-primary text-white"
      } min-h-105 overflow-hidden p-4 text-left sm:p-6`}
    >
      {/* Left Content */}
      <div className="p-4 md:p-6 lg:p-8 xl:p-12 2xl:p-16">
        <div className="mb-5 flex gap-1.5">
          {[...Array(index + 1)].map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 w-4 rounded-sm ${index % 2 === 0 ? "bg-white" : "bg-[#1a2540]"}`}
            />
          ))}
        </div>

        <span
          className={`mb-5 inline-block rounded-full border-[1.4px] px-4 py-1.5 text-[13px] font-semibold ${
            index % 2 === 0 ? "border-white text-white" : "border-[#1a2540] text-[#1a2540]"
          }`}
        >
          {data.tag}
        </span>

        <Text
          as="h3"
          variant={"heading3"}
          className={`mb-4 max-w-105 lg:text-[30px] ${
            index % 2 === 0 ? "text-white" : "text-black"
          } leading-[1.18] font-semibold!`}
        >
          {data.title}
        </Text>

        <p className="mb-7 max-w-120 text-lg leading-relaxed">{data.desc}</p>

        <a
          href="#"
          className={`inline-block w-full rounded-[10px] px-7 py-3 text-center text-sm font-semibold no-underline ${
            index % 2 === 0
              ? "bg-white text-[#0284C7] hover:bg-[#f0f0f0]"
              : "bg-primary text-white hover:bg-[#0269b3]"
          }`}
        >
          {data.cta}
        </a>
      </div>

      {/* Phone */}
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
  );
}

/* -------------------------------------------------------------------------
 * Desktop: the pinned, GSAP-driven card stack (>=1024px only).
 * ---------------------------------------------------------------------- */
function DesktopCardStack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    const total = cards.length;
    if (!total) return;

    const ctx = gsap.context(() => {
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
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${(total - 1) * window.innerHeight * 0.9}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="max-h-[800vh] overflow-hidden">
      <div ref={sectionRef} className="relative overflow-visible py-6 sm:py-12">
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

/* -------------------------------------------------------------------------
 * Mobile / tablet (<1024px): the first card is shown expanded as a
 * "hero", the rest collapse into a simple accordion, matching the
 * reference design. No ScrollTrigger/pin is created at all here —
 * pinning is the most expensive part of the desktop version and is
 * also the part most likely to feel janky on mobile browsers, so
 * skipping it entirely is both a UX and a performance win.
 * ---------------------------------------------------------------------- */
function MobileFeatureAccordion() {
  const [hero, ...rest] = CARDS;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="overflow-hidden py-6 sm:py-12">
      <SectionHeading />

      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        {hero ? (
          <div className="mb-6">
            <FeatureCardContent data={hero} index={0} />
          </div>
        ) : null}

        <div className="overflow-hidden rounded-lg border border-slate-100 sm:rounded-2xl">
          {rest.map((data, i) => {
            const isOpen = openIndex === i;
            const zebra = i % 2 === 1;

            return (
              <div key={data.tag} className={zebra ? "bg-slate-50" : "bg-white"}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left sm:px-5"
                >
                  <span>
                    <Text
                      as="span"
                      variant="paragraphLarge"
                      weight="bold"
                      className="block text-slate-900"
                    >
                      {data.title}
                    </Text>
                    <span className="text-sm text-slate-500">Check out</span>
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/*
                  Only mount the expanded content (and its phone-mockup
                  image) once the user actually opens the row — collapsed
                  rows never pull in that markup or its assets.
                */}
                {isOpen ? (
                  <div className="px-4 pb-6 sm:px-5">
                    <FeatureCardContent data={data} index={i + 1} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <Link
          href="#"
          className="bg-primary mt-6 block w-full rounded-full px-7 py-3.5 text-center text-sm font-semibold text-white no-underline hover:bg-[#0269b3]"
        >
          Get started
        </Link>
      </div>
    </section>
  );
}

function SectionHeading() {
  return (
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
  );
}

/* -------------------------------------------------------------------------
 * Entry point — picks one implementation based on viewport width.
 * ---------------------------------------------------------------------- */
export default function BulkSmsStack() {
  const { isDesktop, mounted } = useIsDesktop();

  // Before hydration/mount, default to the lighter mobile markup —
  // avoids briefly mounting (and fetching images for) the heavier
  // pinned desktop version during the flash of unstyled state.
  if (!mounted) return <MobileFeatureAccordion />;

  return isDesktop ? <DesktopCardStack /> : <MobileFeatureAccordion />;
}
