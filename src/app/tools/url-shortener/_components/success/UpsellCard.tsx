"use client";

import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";

interface UpsellCardProps {
  onCreateAnother: () => void;
}

const UPSELL_CONTENT = {
  title: "Ready to create more links?",
  subtitle: "Get started for free and unlock your link management journey!",
  buttonText: "Shorten another link",
};

export default function UpsellCard({ onCreateAnother }: UpsellCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 sm:flex-row">
      <div className="flex w-full shrink-0 items-center justify-center bg-[#84c5ff] py-6 sm:w-24 sm:py-0">
        <Icon
          name="lucide:mouse-pointer-click"
          className="h-8 w-8 text-slate-900"
          strokeWidth="2.5"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-6 sm:pl-8">
        <div className="flex flex-col gap-1.5">
          <Text variant="paragraphLarge" weight="bold" className="text-slate-900">
            {UPSELL_CONTENT.title}
          </Text>
          <Text variant="paragraphSmall" className="text-slate-600">
            {UPSELL_CONTENT.subtitle}
          </Text>
        </div>
        <button
          type="button"
          onClick={onCreateAnother}
          className="shrink-0 rounded-lg bg-black px-6 py-3.5 transition-transform hover:scale-[1.02] focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:outline-none"
        >
          <Text variant="labelMedium" weight="semibold" className="text-white">
            {UPSELL_CONTENT.buttonText}
          </Text>
        </button>
      </div>
    </div>
  );
}
