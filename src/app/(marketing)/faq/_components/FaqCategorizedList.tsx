"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Text } from "@/components/common/layout";

/** Plain, serializable shape — deliberately excludes `body`/`getText`/etc. */
export interface FaqItem {
  title: string;
  href: string;
}

export default function FaqResultsList({
  grouped,
  query,
}: {
  grouped: Record<string, FaqItem[]>;
  query: string;
}) {
  const filtered = useMemo(() => {
    if (!query.trim()) return grouped;

    const q = query.toLowerCase();
    const result: Record<string, FaqItem[]> = {};

    for (const [category, items] of Object.entries(grouped)) {
      const matches = items.filter((item) => item.title.toLowerCase().includes(q));
      if (matches.length) result[category] = matches;
    }
    return result;
  }, [grouped, query]);

  const categories = Object.entries(filtered);

  return (
    <div className="mt-8">
      <div className="space-y-4 sm:space-y-6 lg:space-y-8">
        {categories.length === 0 && (
          <Text variant="paragraphMedium" className="text-slate-500">
            No articles match &ldquo;{query}&rdquo;.
          </Text>
        )}

        {categories.map(([category, items]) => (
          <div key={category} className="rounded-sm bg-white p-2 ring-[0.8px] ring-[#E6E6E6]">
            <div className="px-4 py-4 sm:px-5">
              <Text variant="paragraphLarge" weight="semibold" className="text-slate-900">
                {category}
              </Text>
            </div>
            <div className="space-y-2">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between rounded-sm px-4 py-3.5 transition-colors hover:bg-blue-50/50 sm:px-5"
                >
                  <Text
                    variant="paragraphMedium"
                    className="group-hover:text-primary text-slate-700"
                  >
                    {item.title}
                  </Text>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-[#0565EB]" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
