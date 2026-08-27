import Image from "next/image";
import { Text } from "@/components/common/layout";
import type { BulkSmsSectionData } from "../types";
import { FeatureCard } from "../shared/FeatureCard";

interface BulkSmsSectionProps {
  data: BulkSmsSectionData;
}

export function BulkSmsSection({ data }: BulkSmsSectionProps) {
  return (
    <section className="flex flex-col gap-10 border-b border-slate-100 pb-16">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <Text
          as="h3"
          variant="heading2"
          weight="bold"
          className="whitespace-pre-line text-slate-900 md:w-1/2"
        >
          {data.title}
        </Text>
        <Text variant="paragraphMedium" className="text-slate-600 md:w-1/2">
          {data.description}
        </Text>
      </div>

      {/* Map Graphic */}
      <div className="relative aspect-[16/9] w-full rounded-2xl bg-[#eef1f6] p-4 sm:p-8 md:aspect-[21/9]">
        <Image src={data.mapImage} alt="Nepal map with users" fill className="object-contain p-4" />
      </div>

      {/* Sub-Features Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {data.subFeatures.map((feature, idx) => (
          <FeatureCard key={idx} feature={feature} />
        ))}
      </div>
    </section>
  );
}
