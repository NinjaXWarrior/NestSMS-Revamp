import { Icon } from "@iconify/react";
import { Text } from "@/components/common/layout";
import type { SubFeature } from "../types";

interface FeatureCardProps {
  feature: SubFeature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-[#E5E7EB]/60 pt-6">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-[3px] border border-slate-200 bg-white text-slate-600 lg:size-8">
          <Icon icon={feature.icon} className="size-5" />
        </div>
        <Text
          variant="heading4"
          as="h3"
          weight="semibold"
          className="text-lg! font-semibold text-[#1F2937] lg:text-xl!"
        >
          {feature.title}
        </Text>
      </div>
      <Text variant="paragraphSmall" className="text-base! leading-relaxed text-[#374151]">
        {feature.description}
      </Text>
    </div>
  );
}
