import Image from "next/image";
import { Text } from "@/components/common/layout";
import { FeatureCard } from "../shared/FeatureCard";
import type { BulkSmsSectionData } from "../types";

interface BulkSmsSectionProps {
  data: BulkSmsSectionData;
}

export function BulkSmsSection({ data }: BulkSmsSectionProps) {
  return (
    <section className="flex flex-col gap-8 border-b border-[#E5E7EB] pb-4 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-3 md:items-start md:justify-between lg:flex-row lg:gap-6">
        <Text
          as="h2"
          variant="heading3"
          weight="semibold"
          className="whitespace-pre-line text-slate-900 md:w-1/2 lg:max-w-xs"
        >
          {data.title}
        </Text>
        <Text variant="paragraphLarge" className="font-medium text-[#1F2937] lg:w-1/2">
          {data.description}
        </Text>
      </div>

      {/* Map Graphic */}
      <div className="relative w-full">
        <Image
          src={data.mapImage}
          alt="Nepal map with users"
          width={1200}
          height={1200}
          className="w-full object-contain"
          sizes="(min-width: 1280px) 828px, (min-width: 1024px) 66vw, 100vw"
          quality={60}
        />
      </div>

      {/* Sub-Features Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {data.subFeatures?.map((feature, idx) => (
          <FeatureCard key={idx} feature={feature} />
        ))}
      </div>
    </section>
  );
}
