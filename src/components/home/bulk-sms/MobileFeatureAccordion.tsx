"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Text } from "@/components/common/layout";
import { CARDS } from "@/constants/home";
import { FeatureCardContent } from "./FeatureCardContent";
import { SectionHeading } from "./SectionHeading";

export function MobileFeatureAccordion() {
  const [hero, ...rest] = CARDS;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="overflow-hidden py-6 sm:py-12">
      <SectionHeading />

      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        {hero && (
          <div className="mb-6">
            <FeatureCardContent data={hero} index={0} />
          </div>
        )}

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

                {isOpen && (
                  <div className="px-4 pb-6 sm:px-5">
                    <FeatureCardContent data={data} index={i + 1} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Link
          href="#"
          className="mt-6 block w-full rounded-full bg-[#0284C7] px-7 py-3.5 text-center text-sm font-semibold text-white no-underline hover:bg-[#0269b3]"
        >
          Get started
        </Link>
      </div>
    </section>
  );
}
