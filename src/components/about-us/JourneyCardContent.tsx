import Image from "next/image";
import Link from "next/link";
import { Text } from "@/components/common/layout";
import type { JourneyMilestone } from "@/types/about-us";
import Icon from "../common/icon";

interface JourneyCardContentProps {
  data: JourneyMilestone;
  index: number;
}

export function JourneyCardContent({ data }: JourneyCardContentProps) {
  return (
    <div
      className={`relative mx-auto min-h-100 w-full overflow-hidden rounded-xs bg-white text-left lg:max-w-280 lg:px-10 2xl:max-w-300`}
    >
      {/* Full-width Image on Top */}
      <div className="relative h-90 w-full overflow-hidden bg-gray-200 min-[1910px]:h-140!">
        <Image
          src={data.img}
          alt={"Nest SMS Journey"}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1400px"
        />
      </div>

      {/* Bottom Content: Date/Button on Left, Description on Right */}
      <div className="grid grid-cols-1 gap-6 p-6 px-0! md:gap-8 lg:grid-cols-5">
        {/* Left Side: Date and Button */}
        <div className="flex flex-col md:col-span-2">
          <div>
            <Text
              as="h3"
              variant="heading3"
              className={`text-2xl! leading-tight font-bold md:text-3xl`}
            >
              {data.period}
            </Text>
          </div>

          <Link href={data.ctaHref} className="mt-3 flex items-center">
            <div
              className={`bg-primary-gradient inline-block h-10 w-fit! rounded-full px-5 py-2 text-center text-sm! font-semibold text-white no-underline md:w-auto`}
            >
              {data.ctaLabel}
            </div>
            <div className="bg-primary-gradient flex size-10 h-full items-center justify-center rounded-full">
              <Icon name="akar-icons:arrow-up-right" className="size-5 text-white" />
            </div>
          </Link>
        </div>

        {/* Right Side: Description */}
        <div className="flex items-center md:col-span-3">
          <p className={`text-base font-medium sm:text-lg 2xl:text-xl!`}>{data.description}</p>
        </div>
      </div>
    </div>
  );
}
