"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { REVIEWS } from "@/constants/reviews";
import { Testimonial } from "@/types/Carousel";
import { Container, Text } from "../common/layout";
import { CarouselNavButtons } from "./CarouselNavButtons";
import { TestimonialSlide } from "./TestimonialSlide";

export default function TestimonialCarousel() {
  // Initialize Embla with looping enabled
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const testimonials = REVIEWS as Testimonial[];

  return (
    <Container className="mb-6 py-6 sm:mb-10 sm:py-12">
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

      {/* Carousel Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {testimonials.map((testimonial) => (
            <TestimonialSlide
              key={testimonial.id}
              testimonial={testimonial}
              elements={
                <CarouselNavButtons
                  className="lg:hidden"
                  onPrev={scrollPrev}
                  onNext={scrollNext}
                  buttonSize="size-10"
                />
              }
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
