import Image from "next/image";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { Testimonial } from "@/types/Carousel";
import { Text } from "../common/layout";

export function TestimonialSlide({
  testimonial,
  elements,
}: {
  testimonial: Testimonial;
  elements?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 flex-[0_0_100%]">
      <div className="grid grid-cols-1 items-center gap-4 md:gap-8 lg:grid-cols-2 lg:gap-10 xl:grid-cols-5">
        {/* Left Side: Video/Image Placeholder */}
        <div
          className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 lg:aspect-square xl:col-span-2"
          style={{ position: "relative" }}
        >
          {testimonial.videoThumbnail ? (
            <Image
              src={testimonial.videoThumbnail}
              alt="Testimonial video thumbnail"
              fill
              className={cn("object-cover object-top")}
            />
          ) : null}
          {/* Play Button Overlay */}
          {/* <div className="absolute z-10 flex h-16 w-16 items-center justify-center md:h-20 md:w-20">
            <Image
              src="/images/shared/icons/mdi--play.svg"
              alt="Play"
              width={80}
              height={80}
              className="h-16 w-16 text-gray-300 md:h-20 md:w-20"
            />{""}
          </div> */}
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center py-4 pr-4 lg:py-8 xl:col-span-3">
          <div className="mb-8 flex items-center justify-between opacity-0 lg:mb-6 lg:opacity-100">
            <Icon icon={"boxicons:quote-right-filled"} className="text-primary size-10" />
          </div>
          <div className="mb-8 text-lg leading-relaxed! text-gray-800 lg:mb-6 lg:text-2xl">
            <div dangerouslySetInnerHTML={{ __html: testimonial.quote }} />
          </div>

          {/* Author Details & Logo */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              {/* Rating */}
              <div
                className="mb-2 flex items-center gap-0.5"
                role="img"
                aria-label={`Rated ${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon
                    key={i}
                    icon="ant-design:star-filled"
                    className="size-5 stroke-2 text-[#FEB100]!"
                  />
                ))}
              </div>
              <Text variant="paragraphLarge" weight="semibold" color="brand" className="">
                {testimonial.authorName}
              </Text>
              <Text variant="paragraphSmall" className="text-[#111111]">
                {testimonial.authorRole}
              </Text>
            </div>

            {testimonial.companyLogo && (
              <div className={cn("relative h-20 w-35")} style={{ position: "relative" }}>
                <Image
                  src={testimonial.companyLogo}
                  alt="Company Logo"
                  fill
                  className={cn("object-contain object-bottom")}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
