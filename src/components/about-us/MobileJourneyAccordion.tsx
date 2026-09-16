"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, Text } from "@/components/common/layout";
import { JOURNEY_MILESTONES } from "@/constants/about-us";
import TestimonialCarousel from "../reusable/Testimonials";
import { JourneyCardContent } from "./JourneyCardContent";
import { JourneySectionHeading } from "./JourneySectionHeading";

export function MobileJourneyAccordion() {
  const [hero, ...rest] = JOURNEY_MILESTONES;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="overflow-hidden py-6 sm:py-12">
      <JourneySectionHeading />

      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        {hero && (
          <div className="mb-6">
            <JourneyCardContent data={hero} index={0} />
          </div>
        )}

        <div className="overflow-hidden rounded-lg border border-slate-100 sm:rounded-2xl">
          {rest.map((data, i) => {
            const isOpen = openIndex === i;
            const zebra = i % 2 === 1;

            return (
              <div key={data.id} className={zebra ? "bg-slate-50" : "bg-white"}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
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

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-6 sm:px-5">
                    <JourneyCardContent data={data} index={i + 1} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Container className="overflow-hidden">
        <TestimonialCarousel />
      </Container>
    </section>
  );
}
