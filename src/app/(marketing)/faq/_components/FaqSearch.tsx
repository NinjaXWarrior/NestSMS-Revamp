"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { Text } from "@/components/common/layout";

/** Plain, serializable shape — deliberately excludes `body`/`getText`/etc. */
export interface FaqItem {
  title: string;
  href: string;
}

export default function FaqSearch({ grouped }: { grouped: Record<string, FaqItem[]> }) {
  const [query, setQuery] = useState("");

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
    <div>
      <div className="relative">
        <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for articles..."
          className="w-full rounded-sm bg-white py-3 pr-4 pl-11 text-sm text-slate-700 shadow-sm ring-blue-100 outline-none focus:border-blue-100 focus:ring-1"
        />
      </div>

      <div className="mt-8 space-y-6">
        {categories.length === 0 && (
          <Text variant="paragraphMedium" className="text-slate-500">
            No articles match &ldquo;{query}&rdquo;.
          </Text>
        )}

        {categories.map(([category, items]) => (
          <div key={category} className="rounded-xl">
            <div className="border-b border-slate-100 px-5 py-4">
              <Text variant="paragraphLarge" weight="semibold" className="text-slate-900">
                {category}
              </Text>
            </div>
            <div className="divide-y divide-slate-100">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-blue-50/50"
                >
                  <Text
                    variant="paragraphMedium"
                    className="group-hover:text-primary text-slate-700"
                  >
                    {item.title}
                  </Text>
                  <ChevronRight className="group-hover:text-primary h-4 w-4 shrink-0 text-slate-300" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
