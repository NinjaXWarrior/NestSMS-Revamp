import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import type { SubFeature } from "../types";

interface FeatureCardProps {
  feature: SubFeature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 shadow-sm">
          <Icon name={feature.icon} className="h-4 w-4" />
        </div>
        <Text variant="labelLarge" weight="bold" className="text-slate-900">
          {feature.title}
        </Text>
      </div>
      <Text variant="paragraphSmall" className="leading-relaxed text-slate-500">
        {feature.description}
      </Text>
    </div>
  );
}
