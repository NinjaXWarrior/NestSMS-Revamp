import Image from "next/image";
import { FlexColumn, Text } from "@/components/common/layout";
import type { BannerData } from "../types";

interface FeatureBannerProps {
  data: BannerData;
}

export function FeatureBanner({ data }: FeatureBannerProps) {
  return (
    <div className="border-border relative flex flex-col justify-between overflow-hidden rounded-[12px] border bg-[#1199ee] pt-8 sm:flex-row sm:items-center lg:pt-12">
      {/* Text Content */}
      <div className="relative z-10 flex max-w-lg flex-col gap-4 p-4 pt-0! text-white sm:p-10 sm:pr-8 lg:p-12">
        <FlexColumn className="gap-3">
          <Text variant="labelSmall" className="font-semibold text-white">
            {data.version}
          </Text>
          <span className="w-fit rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
            <Text variant="labelSmall" weight="medium" className="text-white">
              {data.tag}
            </Text>
          </span>
        </FlexColumn>
        <Text
          as="h4"
          variant="heading4"
          weight="bold"
          className="leading-tight font-semibold text-white"
        >
          {data.title}
        </Text>
        <Text variant="paragraphLarge" className="font-medium text-white">
          {data.description}
        </Text>
      </div>

      {/* Dashboard Mockup Image */}
      <div className="relative h-48 w-full sm:mt-0 sm:h-64 sm:w-1/2 lg:h-80">
        <Image
          src={data.image}
          alt="Dashboard Preview"
          fill
          className="object-contain object-right"
        />
      </div>
    </div>
  );
}
