"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { Search } from "lucide-react";
import { Flex, Text } from "@/components/common/layout";
import FaqCategorySection from "./FaqCategorySection";
import FaqHeader from "./FaqHeader";

interface SerializableFaqItem {
  title: string;
  slug: string;
  category: string;
}

interface FaqAccordionWrapperProps {
  grouped: Record<string, SerializableFaqItem[]>;
}

const FAQ_SOCIAL = [
  { name: "linkedin", icon: "akar-icons:linkedin-fill" },
  { name: "facebook", icon: "cib:facebook-f" },
  { name: "x", icon: "bi:twitter-x" },
];

export default function FaqAccordionWrapper({ grouped }: FaqAccordionWrapperProps) {
  const [query, setQuery] = useState("");
  const [openItems, setOpenItems] = useState<Set<string>>(() => new Set());
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const validSlugs = useMemo(
    () => new Set(Object.values(grouped).flatMap((items) => items.map((item) => item.slug))),
    [grouped],
  );

  const toggleItem = (slug: string) => {
    setOpenItems((prev) => {
      const newOpenItems = new Set(prev);

      if (newOpenItems.has(slug)) {
        newOpenItems.delete(slug);
      } else {
        newOpenItems.add(slug);
      }

      return newOpenItems;
    });
  };

  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;

    const openItemFromHash = () => {
      const rawHash = window.location.hash.slice(1);

      if (!rawHash || rawHash.length > 200) return;

      let slug: string;

      try {
        slug = decodeURIComponent(rawHash);
      } catch {
        return;
      }

      if (!validSlugs.has(slug)) return;

      setQuery("");

      setOpenItems((previous) => {
        if (previous.has(slug)) return previous;

        const next = new Set(previous);
        next.add(slug);

        return next;
      });

      clearTimeout(scrollTimer);

      scrollTimer = setTimeout(() => {
        document.getElementById(slug)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    };

    openItemFromHash();

    window.addEventListener("hashchange", openItemFromHash);

    return () => {
      window.removeEventListener("hashchange", openItemFromHash);
      clearTimeout(scrollTimer);
    };
  }, [validSlugs]);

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

  const searchResults = useMemo(
    () => filtered.flatMap(({ category, items }) => items.map((item) => ({ ...item, category }))),
    [filtered],
  );

  useEffect(() => {
    if (!isSearchOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsSearchOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isSearchOpen]);

  const selectSearchResult = (slug: string) => {
    setOpenItems((previous) => new Set(previous).add(slug));
    setQuery("");
    setIsSearchOpen(false);
    window.history.replaceState(null, "", `#${encodeURIComponent(slug)}`);

    window.setTimeout(() => {
      document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleShare = (platform: string) => {
    const pageUrl = encodeURIComponent(window.location.href);

    const text = encodeURIComponent("Check out this helpful article from Nest SMS");

    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
        break;

      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
        break;

      case "x":
        shareUrl = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${text}`;
        break;

      default:
        return;
    }

    window.open(shareUrl, "_blank", "noopener,noreferrer,width=700,height=600");
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row lg:items-end">
          {isSearchOpen && (
            <button
              type="button"
              aria-label="Close search results"
              className="fixed inset-0 z-40 cursor-default bg-transparent"
              onClick={() => setIsSearchOpen(false)}
            />
          )}

          <div className="relative z-50 h-full flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 z-10 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="How do I upload my contacts?"
              value={query}
              onChange={(e) => {
                const value = e.target.value;
                setQuery(value);
                setIsSearchOpen(value.trim().length > 0);
              }}
              onFocus={() => setIsSearchOpen(query.trim().length > 0)}
              className="focus:border-primary focus:ring-primary/10 w-full rounded-lg border border-slate-200 bg-white py-4 pr-4 pl-12 text-[15px] text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none"
              role="combobox"
              aria-expanded={isSearchOpen}
              aria-controls="faq-search-results"
              aria-autocomplete="list"
            />

            {isSearchOpen && (
              <div
                id="faq-search-results"
                role="listbox"
                aria-label="FAQ search results"
                className="absolute top-full right-0 left-0 mt-2 max-h-[min(26rem,60vh)] overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl"
              >
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-slate-100 py-1">
                    {searchResults.map((item) => (
                      <li key={item.slug} role="option" aria-selected="false">
                        <button
                          type="button"
                          onClick={() => selectSearchResult(item.slug)}
                          className="w-full px-4 py-3 text-left transition-colors hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                        >
                          <span className="block text-sm font-semibold text-slate-900">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-slate-500">
                            {item.category}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-8 text-center text-sm text-slate-500">
                    No articles match &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <Text className="text-sm font-medium text-[#1F2937]">Share to</Text>

            <Flex>
              {FAQ_SOCIAL.map((social) => (
                <button
                  key={social.name}
                  type="button"
                  onClick={() => handleShare(social.name)}
                  aria-label={`Share on ${social.name}`}
                  className="mr-2 flex size-9 cursor-pointer items-center justify-center rounded-md bg-black p-1 last:mr-0"
                >
                  <Icon icon={social.icon} className="text-white" />
                </button>
              ))}
            </Flex>
          </div>
        </div>

        <FaqHeader />
      </div>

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
