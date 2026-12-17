import * as React from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FaqItem } from "@/types/FAQ";
import { Container, Text } from "../common/layout";

export interface FaqSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  faqs: FaqItem[];
  title?: string;
}

export default function FaqSection({
  faqs,
  title = "Frequently asked questions",
  className,
  ...props
}: FaqSectionProps) {
  // Shared <details name> makes the browser close the open answer when another opens.
  const group = React.useId();

  return (
    <section className={cn("bg-primary pt-16 pb-10 md:pt-24 lg:pb-10", className)} {...props}>
      <Container className="max-w-250!">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          {/* Note: Place your green static graphic in the assets folder per Rule 4 */}
          <div className="mb-6 flex h-12 w-12 items-center justify-center lg:size-18.75">
            <Image
              src="/images/shared/faq/review-icon.svg"
              alt="FAQ Icon"
              width={70}
              height={70}
              className="object-contain"
              loading="lazy"
            />
          </div>
          <Text as="h2" variant="heading2" weight="bold" className="text-white">
            {title}
          </Text>
        </div>

        <div className="w-full divide-y divide-white/25 border-none sm:divide-white/50">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              name={group}
              // Animate the answer's height; browsers without ::details-content just open instantly.
              className="group [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-hidden [&::details-content]:transition-[height,content-visibility] [&::details-content]:[transition-behavior:allow-discrete] [&::details-content]:duration-300 [&::details-content]:ease-[cubic-bezier(0.22,1,0.36,1)] open:[&::details-content]:h-auto motion-reduce:[&::details-content]:transition-none"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left marker:content-none lg:py-5">
                <Text
                  variant="paragraphLarge"
                  className="text-base text-white transition-colors duration-200 hover:text-blue-100 sm:text-lg"
                >
                  {faq.question}
                </Text>
                <Plus
                  aria-hidden="true"
                  strokeWidth={2}
                  className="size-6 shrink-0 text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <div className="pr-12 pb-6">
                <div
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                  className="text-base text-white/90"
                />
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
