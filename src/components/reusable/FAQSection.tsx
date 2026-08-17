import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FaqItem } from "@/types/FAQ";
import { Container, Text } from "../common/layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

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
  return (
    <section
      className={cn("bg-[#1a4bce] pt-16 pb-10 md:pt-24", className)}
      {...props}
    >
      <Container className="max-w-250!">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          {/* Note: Place your green static graphic in the assets folder per Rule 4 */}
          <div className="mb-6 flex h-12 w-12 items-center justify-center lg:size-[75px]">
            <Image
              src="/images/shared/faq/review.svg"
              alt="FAQ Icon"
              width={70}
              height={70}
              className="object-contain"
              loading="lazy"
            />
          </div>
          <Text
            as="h2"
            variant="displaySmall"
            weight="bold"
            className="text-white"
          >
            {title}
          </Text>
        </div>

        {/* Accordion */}
        <Accordion className="w-full border-none">
          {faqs.map(faq => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border-b border-blue-400/30"
            >
              {/* 
                Note: By default, shadcn's AccordionTrigger uses a ChevronDown icon.
                If you strictly want the '+' and '-' from the design, update your 
                `src/components/ui/accordion.tsx` file directly (shadcn vendored code).
              */}
              <AccordionTrigger className="py-6 text-left hover:no-underline">
                <Text
                  variant="paragraphLarge"
                  className="text-white transition-colors duration-200 hover:text-blue-100"
                >
                  {faq.question}
                </Text>
              </AccordionTrigger>
              <AccordionContent className="pr-12 pb-6">
                <Text variant="paragraphMedium" className="text-blue-100/80">
                  {faq.answer}
                </Text>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
