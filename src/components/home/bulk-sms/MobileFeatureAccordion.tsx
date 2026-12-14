"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Text } from "@/components/common/layout";
import { CARDS } from "@/constants/home";
import { FeatureCardContent } from "./FeatureCardContent";
import { SectionHeading } from "./SectionHeading";

export function MobileFeatureAccordion() {
  const rest = CARDS;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleCardOpen = (index: number) => {
    setOpenIndex(index);
  };

  return (
    <section className="container overflow-x-clip py-6 sm:py-12" style={{ overflowAnchor: "none" }}>
      <SectionHeading />

      <div className="mx-auto w-full">
        <div className="space-y-3 rounded-lg">
          {rest.map((data, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={data.tag} className="overflow-hidden rounded-lg bg-[#F7F7F7]">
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
                      onClick={() => handleCardOpen(i)}
                      aria-expanded={isOpen}
                      aria-controls={`bulk-sms-feature-${i}`}
                      className={`group flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition-[background-color,opacity,transform] duration-200 hover:bg-slate-100 sm:px-5 ${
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
                          {data.title}
                        </Text>
                        <span className="text-sm text-slate-500">Check out</span>
                      </span>

                      <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-slate-500" />
                    </button>
                  </div>
                </div>

                <div
                  id={`bulk-sms-feature-${i}`}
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
                    >
                      <FeatureCardContent data={data} index={i + 1} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Link
          href="#"
          className="bg-primary-gradient hover:bg-primary-gradient-hover mt-6 block w-full rounded-md px-7 py-3.5 text-center text-sm font-semibold text-white no-underline"
        >
          Get started
        </Link>
      </div>
    </section>
  );
}
