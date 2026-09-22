"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useDebounce } from "@/hooks/use-debounce";
import type { SearchHit } from "@/lib/knowledge-search-index";

export function KnowledgeBaseSearch() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 280);

  const [results, setResults] = useState<SearchHit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
    <div className="relative w-full">
      {/* Search icon */}
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
        {isLoading ? (
          <Icon
            icon="lucide:loader-circle"
            className="text-primary size-5 animate-spin lg:size-6"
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
                  Press{""}
                  <kbd className="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-mono text-[10px]">
                    Esc
                  </kbd>
                  {""}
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
                icon="mingcute:empty-box-line"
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
  );
}
