import Image from "next/image";
import { FlexColumn, Text } from "@/components/common/layout";
import type { BannerData } from "../types";

interface FeatureBannerProps {
  data: BannerData;
}

export function FeatureBanner({ data }: FeatureBannerProps) {
  return (
    <div className="border-border bg-primary-gradient relative flex flex-col-reverse justify-between overflow-hidden rounded-[12px] border pt-6 sm:items-center sm:pt-8 lg:flex-row lg:pt-12">
      {/* Text Content */}
      <div className="relative z-10 flex flex-col gap-2 p-4 pt-0! text-white sm:p-10 sm:pr-8 lg:max-w-lg lg:gap-4 lg:p-12">
        <FlexColumn className="gap-2 lg:gap-3">
          <Text variant="labelSmall" className="font-semibold text-white">
            {data.version}
          </Text>
          <span className="w-fit rounded-full bg-white px-3 py-1 backdrop-blur-md">
            <Text variant="labelSmall" weight="medium" className="">
              {data.tag}
            </Text>
          </span>
        </FlexColumn>
        <Text
          as="h2"
          variant="heading4"
          weight="bold"
          className="mt-2 text-[28px]! leading-tight font-medium text-white sm:font-semibold"
        >
          {data.title}
        </Text>
        <Text variant="paragraphLarge" className="font-medium text-white">
          {data.description}
        </Text>
      </div>

      {/* Dashboard Mockup Image */}
      <div className="relative mb-6 w-full sm:min-h-48 lg:mb-0 lg:h-80 lg:w-1/2">
        <Image
          src={data.image}
          alt="Dashboard Preview"
          fill
          className="hidden object-contain object-right lg:block"
          sizes="(min-width: 1280px) 382px, 42vw"
          quality={60}
        />
        <Image
          src={data.sm_image}
          alt="Dashboard Preview"
          width={900}
          height={500}
          className="mx-auto h-auto w-[90%]! object-center lg:hidden"
          sizes="90vw"
          quality={60}
        />
      </div>
    </div>
  );
}
