"use client";

import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { TierSelectorProps } from "@/types/home";

export default function TierSelector({
  tiers,
  selectedTier,
  onSelect,
}: TierSelectorProps) {
  return (
    <FlexColumn className="gap-6">
      <Text variant="heading4" weight="semibold" className="text-slate-900">
        Select a Tier Plan<span className="ml-1 text-red-500">*</span>
      </Text>
      <FlexRow className="flex-wrap items-center gap-3">
        {tiers.map(tier => {
          const isSelected = selectedTier === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => onSelect(tier.id)}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-full px-5 py-2 transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none",
                isSelected
                  ? "bg-blue-600"
                  : "bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              <Text
                variant="paragraphSmall"
                weight="medium"
                className="inherit"
              >
                {tier.name}
              </Text>
            </button>
          );
        })}
      </FlexRow>
    </FlexColumn>
  );
}
