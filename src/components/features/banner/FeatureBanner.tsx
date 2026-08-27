import Image from "next/image";
import { Text } from "@/components/common/layout";
import type { BannerData } from "../types";

interface FeatureBannerProps {
  data: BannerData;
}

export function FeatureBanner({ data }: FeatureBannerProps) {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-[12px] bg-[#1199ee] p-8 sm:flex-row sm:items-center sm:p-10 lg:p-12">
      {/* Text Content */}
      <div className="relative z-10 flex max-w-sm flex-col gap-4 text-white sm:pr-8">
        <div className="flex items-center gap-3">
          <Text variant="labelSmall" className="text-blue-100">
            {data.version}
          </Text>
          <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
            <Text variant="labelSmall" weight="medium" className="text-white">
              {data.tag}
            </Text>
          </span>
        </div>
        <Text as="h2" variant="heading3" weight="bold" className="leading-tight text-white">
          {data.title}
        </Text>
        <Text variant="paragraphSmall" className="text-blue-50">
          {data.description}
        </Text>
      </div>

      {/* Dashboard Mockup Image */}
      <div className="relative mt-8 h-48 w-full sm:mt-0 sm:h-64 sm:w-1/2 lg:h-[280px]">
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
