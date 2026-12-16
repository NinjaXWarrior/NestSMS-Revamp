"use client";

import { Sparkles } from "lucide-react";
import { FlexColumn, FlexRow } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { TierSelectorProps } from "@/types/home";

export default function TierSelector({ tiers, selectedTier, onSelect }: TierSelectorProps) {
  return (
    <fieldset>
      <legend className="sr-only">Choose a messaging plan</legend>
      <FlexColumn>
        <FlexRow className="flex-wrap items-center gap-3">
          {tiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            const isCustomTier = tier.id === "custom";
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelect(tier.id)}
                aria-pressed={isSelected}
                className={cn(
                  "group flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 transition-all duration-300 sm:px-5",
                  isSelected
                    ? "bg-primary-gradient text-white"
                    : "hover:bg-primary-gradient bg-white hover:text-white",
                )}
              >
                {isCustomTier && (
                  <Sparkles
                    className={cn("hidden group-hover:block", isSelected && "block")}
                    aria-hidden="true"
                  />
                )}
                {tier.name}
              </button>
            );
          })}
        </FlexRow>
      </FlexColumn>
    </fieldset>
  );
}
