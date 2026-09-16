"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Text } from "@/components/common/layout";
import FaqCategorySection from "./FaqCategorySection";

interface SerializableFaqItem {
  title: string;
  slug: string;
  category: string;
}

interface FaqAccordionWrapperProps {
  grouped: Record<string, SerializableFaqItem[]>;
}

export default function FaqAccordionWrapper({ grouped }: FaqAccordionWrapperProps) {
  const [query, setQuery] = useState("");
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (slug: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(slug)) {
      newOpenItems.delete(slug);
    } else {
      newOpenItems.add(slug);
    }
    setOpenItems(newOpenItems);
  };

  // Convert grouped object to array for easier filtering
  const categories = useMemo(() => {
    return Object.entries(grouped).map(([category, items]) => ({
      category,
      items,
    }));
  }, [grouped]);

  const filtered = useMemo(() => {
    if (!query.trim()) return categories;

    const q = query.toLowerCase();
    return categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => item.title.toLowerCase().includes(q)),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [categories, query]);

  return (
    <>
      {/* Search Bar */}
      <div className="mt-6 mb-8">
        <div className="relative">
          <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="How do i upload my contacts?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-3.5 pr-4 pl-12 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#0565EB] focus:ring-2 focus:ring-[#0565EB]/10 focus:outline-none"
          />
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4 sm:space-y-6 lg:space-y-8">
        {filtered.length === 0 && (
          <Text variant="paragraphMedium" className="text-slate-500">
            No articles match &ldquo;{query}&rdquo;.
          </Text>
        )}

        {filtered.map((cat) => (
          <FaqCategorySection
            key={cat.category}
            category={cat.category}
            items={cat.items}
            openItems={openItems}
            onToggle={toggleItem}
          />
        ))}
      </div>
    </>
  );
}
