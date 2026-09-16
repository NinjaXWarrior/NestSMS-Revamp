import Image from "next/image";
import Link from "next/link";
import { Text } from "@/components/common/layout";
import { JOURNEY_IMAGE } from "@/constants/about-us";
import type { JourneyMilestone } from "@/types/about-us";
import Icon from "../common/icon";

interface JourneyCardContentProps {
  data: JourneyMilestone;
  index: number;
}

export function JourneyCardContent({ data, index }: JourneyCardContentProps) {
  const alt = index % 2 !== 0;

  return (
    <div
      className={`relative mx-auto min-h-100 w-full max-w-200 overflow-hidden rounded-lg bg-white text-left`}
    >
      {/* Full-width Image on Top */}
      <div className="relative h-75 w-full overflow-hidden rounded-sm bg-gray-200">
        <Image
          src={data.img}
          alt={"Nest SMS Journey"}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1400px"
        />
      </div>

      {/* Bottom Content: Date/Button on Left, Description on Right */}
      <div className="grid grid-cols-1 gap-6 p-6 px-0! md:grid-cols-2 md:gap-8">
        {/* Left Side: Date and Button */}
        <div className="flex flex-col justify-between">
          <div>
            <Text
              as="h3"
              variant="heading3"
              className={`text-2xl leading-tight font-bold md:text-3xl lg:text-4xl`}
            >
              {data.period}
            </Text>
          </div>

          <Link href={data.ctaHref} className="mt-6 flex items-center">
            <div
              className={`bg-primary inline-block h-10 w-fit! rounded-full px-7 py-2 text-center font-semibold text-white no-underline md:w-auto`}
            >
              {data.ctaLabel}
            </div>
            <div className="bg-primary flex size-10 h-full items-center justify-center rounded-full">
              <Icon name="akar-icons:arrow-up-right" className="size-6 text-white" />
            </div>
          </Link>
        </div>

        {/* Right Side: Description */}
        <div className="flex items-center">
          <p className={`text-base leading-relaxed`}>{data.description}</p>
        </div>
      </div>
    </div>
  );
}
