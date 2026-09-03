"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Text } from "@/components/common/layout";
import { CARDS } from "@/constants/home";
import { FeatureCardContent } from "./FeatureCardContent";
import { SectionHeading } from "./SectionHeading";

export function MobileFeatureAccordion() {
  const rest = CARDS;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleCardOpen = (index: number) => {
    setOpenIndex(index);

    // Scroll to the card after a short delay to allow state update
    setTimeout(() => {
      cardRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <section className="container overflow-hidden py-6 sm:py-12">
      <SectionHeading />

      <div className="mx-auto w-full max-w-2xl sm:px-6">
        <div className="space-y-6 overflow-hidden rounded-lg">
          {rest.map((data, i) => {
            const isOpen = openIndex === i;

            return (
              <div
                key={data.tag}
                className="overflow-hidden"
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
              >
                {!isOpen && (
                  <button
                    type="button"
                    onClick={() => handleCardOpen(i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 bg-[#F7F7F7] px-4 py-4 text-left transition-all duration-300 sm:px-5"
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

                    <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200" />
                  </button>
                )}

                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {isOpen && (
                    <div className="animate-in fade-in slide-in-from-top-4 pb-4 duration-500 sm:px-5">
                      <FeatureCardContent data={data} index={i + 1} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <Link
          href="#"
          className="bg-primary mt-6 block w-full rounded-md px-7 py-3.5 text-center text-sm font-semibold text-white no-underline hover:bg-[#0269b3]"
        >
          Get started
        </Link>
      </div>
    </section>
  );
}
