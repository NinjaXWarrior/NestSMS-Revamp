"use client";

import { useCallback, useRef } from "react";
import { Icon } from "@iconify/react";
import useEmblaCarousel from "embla-carousel-react";
import { REVIEWS } from "@/constants/reviews";
import { useInViewTrigger } from "@/hooks/useInViewTrigger";
import { cn } from "@/lib/utils";
import { Testimonial } from "@/types/Carousel";
import { Container, Text } from "../common/layout";
import { CarouselNavButtons } from "./CarouselNavButtons";
import { TestimonialSlide } from "./TestimonialSlide";

export default function TestimonialCarousel({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  // Set the looping carousel up only once the section is near: measuring every slide while the page
  // loads blocked it (Total Blocking Time).
  const near = useInViewTrigger(sectionRef, 0, "100% 0px");
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const testimonials = REVIEWS as Testimonial[];

  return (
    <Container ref={sectionRef} className={cn("py-6 sm:mb-6 sm:py-18", className)}>
      {/* Header */}
      <div className="mb-6 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <Text variant="paragraphSmall" className="text-gray-500">
            Real Feedback from Happy Clients
          </Text>
          <Text as="h2" variant="heading2" weight="bold" className="text-slate-900">
            What Our Clients Say
          </Text>
        </div>

        {/* Desktop Navigation Buttons */}
        <CarouselNavButtons
          onPrev={scrollPrev}
          onNext={scrollNext}
          buttonSize="size-12"
          className="hidden lg:flex"
        />
      </div>

      <div className="relative">
        {/* Keep mobile controls outside Embla's moving track. */}
        <div className="absolute inset-0 z-10 flex w-full flex-col gap-8 bg-transparent lg:hidden">
          <div className="aspect-video h-fit w-full"></div>

          <div className="relative z-99 flex items-center justify-between">
            <Icon icon={"boxicons:quote-right-filled"} className="text-primary size-10" />
            <CarouselNavButtons
              className="lg:hidden"
              onPrev={scrollPrev}
              onNext={scrollNext}
              buttonSize="size-10"
            />
          </div>
        </div>

        {/* Carousel Viewport */}
        <div className="overflow-hidden" ref={near ? emblaRef : undefined}>
          <div className="flex touch-pan-y">
            {testimonials.map((testimonial) => (
              <TestimonialSlide key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
