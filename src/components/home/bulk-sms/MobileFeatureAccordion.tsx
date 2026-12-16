"use client";

import { useEffect, useRef, useState } from "react";
import { CARDS } from "@/constants/home";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

/** Below lg: a swipeable card carousel. Type chips on top jump to (and follow) the active card;
 *  each card shows its SMS as a live bubble on a phone screen instead of the tall mockup image. */
export function MobileFeatureAccordion() {
  const trackRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Cards that have been mostly on screen: their message bubble has "arrived" (tablet shows two at once).
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set());

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = [...track.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => cards.indexOf(e.target));
        if (shown.length) setSeen((prev) => new Set([...prev, ...shown]));
      },
      { root: track, threshold: 0.6 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = [...track.children] as HTMLElement[];
    const left = track.scrollLeft + cards[0].offsetLeft;
    // At the far end the last card may never reach the start edge, so treat "scrolled to the end" as last.
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const nearest = cards.reduce(
      (best, card, i) =>
        Math.abs(card.offsetLeft - left) < Math.abs(cards[best].offsetLeft - left) ? i : best,
      0,
    );
    const next = atEnd ? cards.length - 1 : nearest;
    setActive(next);
    // Keep the active chip in view when the chip row itself overflows (phones).
    const chips = chipsRef.current;
    const chip = chips?.children[next] as HTMLElement | undefined;
    if (chips && chip) {
      chips.scrollTo({
        left: chip.offsetLeft - chips.clientWidth / 2 + chip.offsetWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.children[0] as HTMLElement).offsetLeft,
      behavior: "smooth",
    });
  };

  return (
    <section className="container overflow-x-clip py-6 sm:py-12">
      <SectionHeading />

      {/* Type chips */}
      <div
        ref={chipsRef}
        role="tablist"
        aria-label="SMS types"
        className="relative -mx-5 mb-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8"
      >
        {CARDS.map((card, i) => (
          <button
            key={card.tag}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`bulk-sms-card-${i}`}
            onClick={() => goTo(i)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
              active === i
                ? "bg-primary-gradient text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200",
            )}
          >
            {card.tag.replace(" SMS", "")}
          </button>
        ))}
      </div>

      {/* Card track: bleeds to the screen edges so the next card peeks in. */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="relative -mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {CARDS.map((card, i) => {
          const dark = i % 2 === 0;
          const arrived = seen.has(i);

          return (
            <article
              key={card.tag}
              id={`bulk-sms-card-${i}`}
              role="tabpanel"
              aria-label={card.tag}
              className={cn(
                "flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl sm:w-[62%] md:w-[46%]",
                dark
                  ? "bg-primary-gradient text-white"
                  : "bg-[linear-gradient(180deg,#DCE8FB_-34.5%,#F7F9FD_99.95%)] text-slate-900 ring-1 ring-[#0066FF]/10",
              )}
            >
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-4 flex items-center justify-between text-xs font-medium">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1",
                      dark ? "border-white/60" : "border-[#1a2540]/70 text-[#1a2540]",
                    )}
                  >
                    {card.tag}
                  </span>
                  <span className={dark ? "text-white/70" : "text-slate-400"}>
                    0{i + 1} / 0{CARDS.length}
                  </span>
                </div>

                <h3 className="mb-2 text-xl leading-snug font-semibold">{card.title.trim()}</h3>
                <p
                  className={cn(
                    "text-[15px] leading-relaxed",
                    dark ? "text-white/85" : "text-slate-600",
                  )}
                >
                  {card.desc.trim()}
                </p>
              </div>

              {/* Phone screen peeking up from the card's bottom edge */}
              <div className="mt-auto px-5">
                <div className="mx-auto max-w-72 rounded-t-[28px] bg-black px-4 pt-4 pb-5 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.4)]">
                  <div className="mb-3 text-center">
                    <span className="inline-block rounded-full border border-white/20 px-3 py-0.5 text-[11px] font-medium text-white">
                      {card.sender.toUpperCase()}
                    </span>
                    <p className="mt-1 text-[10px] text-white/50">{card.time}</p>
                  </div>
                  <p
                    className={cn(
                      "w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-[#E9E9EB] px-3 py-2 text-[13px] leading-snug text-black transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
                      arrived ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                    )}
                  >
                    {card.msg}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
