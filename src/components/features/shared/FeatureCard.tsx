import Image from "next/image";
import { Text } from "@/components/common/layout";
import type { SubFeature } from "../types";

interface FeatureCardProps {
  feature: SubFeature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-[#E5E7EB]/60 pt-6">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-slate-200 bg-white text-slate-600">
          <Image
            src={feature.icon}
            height={50}
            width={50}
            alt={feature.title}
            className="h-4 w-4"
          />
        </div>
        <Text
          variant="heading4"
          as="h3"
          weight="semibold"
          className="text-xl font-semibold text-[#1F2937]"
        >
          {feature.title}
        </Text>
      </div>
      <Text variant="paragraphSmall" className="leading-relaxed text-[#374151]">
        {feature.description}
      </Text>
    </div>
  );
}
