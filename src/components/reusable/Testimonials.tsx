"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { REVIEWS } from "@/constants/reviews";
import { Testimonial } from "@/types/Carousel";
import Icon from "../common/icon";
import { Text } from "../common/layout";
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
    <div className="py-12">
      {/* Header */}
      <div className="mb-6 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <Text variant="paragraphSmall" className="text-gray-500">
            Real Feedback from Happy Clients
          </Text>
          <Text
            as="h2"
            variant="heading2"
            weight="bold"
            className="text-slate-900"
          >
            What Our Clients Say
          </Text>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button
            onClick={scrollPrev}
            aria-label="Previous testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
          >
            <Icon
              name="lucide:chevron-left"
              className="h-5 w-5 text-gray-600"
            />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
          >
            <Icon
              name="lucide:chevron-right"
              className="h-5 w-5 text-gray-600"
            />
          </button>
        </div>
      </div>

      {/* Carousel Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {testimonials.map(testimonial => (
            <TestimonialSlide key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
}
