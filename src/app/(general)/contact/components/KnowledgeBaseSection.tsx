"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Text } from "@/components/common/layout";
import { KNOWLEDGE_BASE } from "@/constants/contact";
import type { SearchHit } from "@/lib/knowledge-search-index";

// ── Types ─────────────────────────────────────────────────────────────────────
interface BaseCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: "articles" | "action";
}

interface ArticleCard extends BaseCard {
  type: "articles";
  avatars: string[];
  extraAvatarLabel: string;
  authorCount: number;
  itemsCount: number;
  itemsLabel: string;
  link: string;
}

interface ActionCard extends BaseCard {
  type: "action";
  buttonText: string;
  link: string;
}

type KnowledgeBaseItem = ArticleCard | ActionCard;

// ── Debounce hook ─────────────────────────────────────────────────────────────
function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function KnowledgeBaseSection() {
  const cards = KNOWLEDGE_BASE as KnowledgeBaseItem[];

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 280);

  const [results, setResults] = useState<SearchHit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  // const [totalArticles, setTotalArticles] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ── Fetch search results ────────────────────────────────────────────────────
  useEffect(() => {
    const fetchResults = async () => {
      const q = debouncedQuery;
      if (q.trim().length < 2) {
        setResults([]);
        setIsOpen(false);
        setHasSearched(false);
        return;
      }

      setIsLoading(true);
      try {
        const res = await fetch(`/api/knowledge-search?q=${encodeURIComponent(q.trim())}&limit=8`);
        const data = (await res.json()) as { results: SearchHit[]; total?: number };
        setResults(data.results ?? []);
        // if (data.total != null) setTotalArticles(data.total);
        setHasSearched(true);
        setIsOpen(true);
      } catch {
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    void fetchResults();
  }, [debouncedQuery]);

  // Prefetch the total article count once on mount so the hint is immediately accurate
  useEffect(() => {
    fetch("/api/knowledge-search?q=")
      .then((r) => r.json())
      // .then((d: { total?: number }) => {
      //   if (d.total != null) setTotalArticles(d.total);
      // })
      .catch(() => {});
  }, []);

  // ── Close dropdown on outside click ─────────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    setHasSearched(false);
    inputRef.current?.focus();
  };

  // ── Highlight matching text ──────────────────────────────────────────────────
  function highlight(text: string, q: string) {
    if (!q.trim()) return text;
    const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-green-500 px-0.5 font-medium text-white">
              {part}
            </mark>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-7xl! bg-white px-4 py-6 sm:px-6 sm:py-12">
      {/* Header & Search */}
      <div className="mx-auto mb-6 flex max-w-3xl flex-col items-center text-center lg:mb-8">
        <Text as="h2" variant="displaySmall" weight="bold" className="mb-10 text-slate-900">
          Nest SMS Help &amp; Knowledge Base
        </Text>

        {/* Search Input + Dropdown */}
        <div className="relative w-full">
          {/* Search icon */}
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
            {isLoading ? (
              <Icon
                icon="lucide:loader-circle"
                className="size-5 animate-spin text-blue-500 lg:size-6"
              />
            ) : (
              <Icon icon="lucide:search" className="size-5 text-slate-400 lg:size-6" />
            )}
          </div>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (hasSearched || results.length > 0) setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search for help articles, FAQs, guides..."
            className="focus:border-primary focus:ring-primary w-full rounded-md border border-slate-200 bg-white py-4 pr-12 pl-14 text-slate-900 transition-colors placeholder:text-slate-500 focus:ring-1 focus:outline-none"
            aria-label="Search the knowledge base"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            role="combobox"
            aria-controls="search-results"
          />

          {/* Clear button */}
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-700"
              aria-label="Clear search"
            >
              <Icon icon="lucide:x" className="size-4" />
            </button>
          )}

          {/* Results dropdown */}
          {isOpen && (
            <div
              id="search-results"
              ref={dropdownRef}
              role="listbox"
              aria-label="Search results"
              className="absolute top-full right-0 left-0 z-50 mt-1 max-h-105 overflow-y-auto rounded-md border border-slate-200 bg-gray-50 shadow-2xl"
            >
              {results.length > 0 ? (
                <>
                  <ul className="divide-y divide-slate-200">
                    {results.map((hit) => (
                      <li key={hit.href} role="option" aria-selected="false">
                        <Link
                          href={hit.href}
                          className="block px-4 py-3 text-left transition-colors hover:bg-blue-50"
                          onClick={() => setIsOpen(false)}
                        >
                          {/* Title with highlight */}
                          <p className="text-sm font-semibold text-slate-900">
                            {highlight(hit.title, debouncedQuery)}
                          </p>
                          {/* Snippet */}
                          {hit.snippet && (
                            <p className="mt-0.5 text-sm text-slate-500">
                              {highlight(hit.snippet, debouncedQuery)}
                            </p>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-end border-t border-slate-200 px-4 py-3 lg:justify-between">
                    <span className="hidden text-sm text-slate-400 lg:block">
                      Press{" "}
                      <kbd className="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-mono text-[10px]">
                        Esc
                      </kbd>{" "}
                      to close
                    </span>
                    <Link
                      href={`/faq?q=${encodeURIComponent(debouncedQuery)}`}
                      className="text-primary text-sm font-medium hover:underline"
                      onClick={() => setIsOpen(false)}
                    >
                      View all
                    </Link>
                  </div>
                </>
              ) : hasSearched && !isLoading ? (
                <div className="px-4 py-8 text-center">
                  <Icon
                    icon="lmingcute:empty-box-line"
                    className="mx-auto mb-3 size-8 stroke-2 text-zinc-600"
                  />
                  <p className="font-medium text-slate-700">
                    No results for &ldquo;{debouncedQuery}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Try different keywords or browse the categories below.
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {cards.map((card) => (
          <Link href={card.link || "#"} key={card.id} className="group h-full">
            <div
              key={card.id}
              className="border-border hover:border-primary flex h-full min-h-55 cursor-pointer flex-col rounded-[8px] border bg-white p-6 md:p-8"
            >
              {/* Card Icon */}
              <div className="text-primary mb-5 flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50">
                <Icon icon={card.icon} className="h-5 w-5" />
              </div>

              {/* Content Area */}
              <div className="mb-8 flex flex-1 flex-col gap-1">
                <Text
                  as="h3"
                  variant="heading4"
                  weight="medium"
                  className="text-xl! text-[#1A1A1A]!"
                >
                  {card.title}
                </Text>
                <Text variant="paragraphMedium" className="text-slate-600">
                  {card.description}
                </Text>
              </div>

              {/* Footer */}
              <div className="mt-auto">
                {card.type === "articles" ? (
                  <div className="flex items-center gap-4">
                    {/* Avatar stack */}
                    <div className="flex -space-x-2">
                      {card.avatars.map((avatar, idx) => (
                        <div
                          key={idx}
                          className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-slate-200"
                        >
                          <Image
                            src={"/temporary/review.jpeg"}
                            alt="Author avatar"
                            fill
                            className="size-20 object-cover"
                          />
                        </div>
                      ))}
                      <div className="text-primary relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-blue-50">
                        <span className="text-[9px] font-bold">{card.extraAvatarLabel}</span>
                      </div>
                    </div>
                    {/* Meta text */}
                    <Text variant="labelMedium" className="text-slate-500">
                      {card.authorCount} {card.authorCount === 1 ? "author" : "authors"}
                      <span className="mx-1">•</span>
                      {card.itemsCount} {card.itemsLabel}
                    </Text>
                  </div>
                ) : (
                  <Link
                    href={card.link || "#"}
                    className="bg-primary hover:bg-primary/80 inline-flex items-center justify-center rounded-md px-5 py-2.5 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none lg:py-3"
                  >
                    <Text variant="labelMedium" weight="semibold" className="text-white">
                      {card.buttonText}
                    </Text>
                  </Link>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
