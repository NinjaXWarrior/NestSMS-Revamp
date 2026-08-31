"use client";

import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { TierSelectorProps } from "@/types/home";

export default function TierSelector({ tiers, selectedTier, onSelect }: TierSelectorProps) {
  return (
    <FlexColumn className="gap-6">
      <Text variant="heading4" weight="semibold" className="text-slate-900">
        Select a Tier Plan<span className="ml-1 text-red-500">*</span>
      </Text>
      <FlexRow className="flex-wrap items-center gap-3">
        {tiers.map((tier) => {
          const isSelected = selectedTier === tier.id;
          const isCustomTier = tier.id === "custom";
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => onSelect(tier.id)}
              className={cn(
                "group flex items-center justify-center gap-1.5 rounded-full px-5 py-2 transition-all duration-300",
                isSelected ? "bg-primary text-white" : "hover:bg-primary bg-white hover:text-white",
              )}
            >
              {isCustomTier && (
                <Icon
                  name="humbleicons:sparks"
                  className={cn("hidden group-hover:block", isSelected && "block")}
                />
              )}
              {tier.name}
            </button>
          );
        })}
      </FlexRow>
    </FlexColumn>
  );
}
