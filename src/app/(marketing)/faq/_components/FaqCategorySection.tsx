"use client";

import { Text } from "@/components/common/layout";
import FaqAccordionItem from "./FaqAccordionItem";

interface SerializableFaqItem {
  title: string;
  slug: string;
  category: string;
}

interface FaqCategorySectionProps {
  category: string;
  items: SerializableFaqItem[];
  openItems: Set<string>;
  onToggle: (slug: string) => void;
}

export default function FaqCategorySection({
  category,
  items,
  openItems,
  onToggle,
}: FaqCategorySectionProps) {
  return (
    <div className="rounded-sm bg-white p-2 ring-[0.8px] ring-[#E6E6E6]">
      <div className="px-4 py-4 sm:px-5">
        <Text variant="paragraphLarge" weight="semibold" className="text-slate-900">
          {category}
        </Text>
      </div>
      <div className=" ">
        {items.map((item) => (
          <FaqAccordionItem
            key={item.slug}
            title={item.title}
            slug={item.slug}
            isOpen={openItems.has(item.slug)}
            onToggle={() => onToggle(item.slug)}
          />
        ))}
      </div>
    </div>
  );
}
