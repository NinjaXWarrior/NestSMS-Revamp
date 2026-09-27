"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Text } from "@/components/common/layout";
import { JOURNEY_MILESTONES } from "@/constants/about-us";
import TestimonialCarousel from "../reusable/Testimonials";
import { JourneyCardContent } from "./JourneyCardContent";
import { JourneySectionHeading } from "./JourneySectionHeading";

export function MobileJourneyAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="overflow-x-clip pt-6 sm:py-12" style={{ overflowAnchor: "none" }}>
      <JourneySectionHeading />

      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        <div className="mb-6 space-y-3 rounded-lg">
          {JOURNEY_MILESTONES.map((data, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={`${data.id}-${i}`} className="overflow-hidden rounded-lg bg-[#F7F7F7]">
                <div
                  aria-hidden={isOpen}
                  inert={isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(i)}
                      aria-expanded={isOpen}
                      aria-controls={`journey-milestone-${i}`}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-[background-color,opacity,transform] duration-200 hover:bg-slate-100 sm:px-5 ${
                        isOpen ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100"
                      }`}
                    >
                      <span>
                        <Text
                          as="span"
                          variant="paragraphLarge"
                          weight="bold"
                          className="block text-slate-900"
                        >
                          {data.period}
                        </Text>
                        <span className="text-sm text-slate-500">Learn more</span>
                      </span>

                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
                    </button>
                  </div>
                </div>

                <div
                  id={`journey-milestone-${i}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:px-3 sm:pb-3 ${
                        isOpen
                          ? "translate-y-0 opacity-100 delay-100"
                          : "-translate-y-2 px-2 pb-2 opacity-0"
                      }`}
                      onClick={(event) => {
                        if (!(event.target as HTMLElement).closest("a")) setOpenIndex(null);
                      }}
                    >
                      <button type="button" className="sr-only" onClick={() => setOpenIndex(null)}>
                        Close {data.period} milestone
                      </button>
                      <JourneyCardContent data={data} index={i + 1} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TestimonialCarousel className="mb-0 pb-0" />
    </section>
  );
}
