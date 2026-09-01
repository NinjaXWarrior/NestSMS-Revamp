import Image from "next/image";
import { Testimonial } from "@/types/Carousel";
import Icon from "../common/icon";
import { Text } from "../common/layout";

export function TestimonialSlide({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="min-w-0 flex-[0_0_100%]">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16 xl:grid-cols-5">
        {/* Left Side: Video/Image Placeholder */}
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-gray-50 xl:col-span-2">
          {testimonial.videoThumbnail ? (
            <Image
              src={testimonial.videoThumbnail}
              alt="Testimonial video thumbnail"
              fill
              className="object-cover"
            />
          ) : null}
          {/* Play Button Overlay */}
          <div className="absolute z-10 flex h-16 w-16 items-center justify-center md:h-20 md:w-20">
            <Image
              src="/images/shared/icons/mdi--play.svg"
              alt="Play"
              width={80}
              height={80}
              className="h-16 w-16 text-gray-300 md:h-20 md:w-20"
            />{" "}
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center py-4 pr-4 lg:py-8 xl:col-span-3">
          <Image
            src="/images/shared/icons/fa6-solid--quote-left.svg"
            alt="Quote"
            width={40}
            height={40}
            className="mb-6 h-10 w-10"
          />
          <Text
            variant="paragraphLarge"
            className="mb-8 leading-snug! text-gray-800 lg:mb-12 lg:text-2xl"
          >
            {testimonial.quote}
          </Text>

          {/* Rating */}
          <div
            className="mb-2 flex items-center gap-1"
            aria-label={`Rated ${testimonial.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon
                key={i}
                name="lucide:star"
                fill="currentColor"
                className={
                  i < testimonial.rating
                    ? "size-4.5 text-[#FEB100] 2xl:size-5"
                    : "size-4.5 text-gray-200 2xl:size-5"
                }
              />
            ))}
          </div>

          {/* Author Details & Logo */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <Text variant="paragraphLarge" weight="semibold" color="brand" className="">
                {testimonial.authorName}
              </Text>
              <Text variant="paragraphSmall" className="text-[#111111]">
                {testimonial.authorRole}
              </Text>
            </div>

            {testimonial.companyLogo && (
              <div className="relative h-8 w-24">
                <Image
                  src={testimonial.companyLogo}
                  alt="Company Logo"
                  fill
                  className="object-contain object-right-bottom"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
