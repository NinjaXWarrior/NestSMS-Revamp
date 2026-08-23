"use client";

import { useEffect, useRef, useState } from "react";

interface SearchResult {
  id: string;
  url: string;
  title: string;
  excerpt: string;
}

interface PagefindResult {
  data: () => Promise<PagefindResultData>;
}

interface PagefindResultData {
  url: string;
  meta: {
    title?: string;
  };
  excerpt: string;
}

export function DocsSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagefindReady, setPagefindReady] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Check if Pagefind is loaded
  useEffect(() => {
    const checkPagefind = setInterval(() => {
      if (window.pagefind) {
        setPagefindReady(true);
        clearInterval(checkPagefind);
        console.log("Pagefind detected and ready");
      }
    }, 100);

    // Stop checking after 10 seconds
    setTimeout(() => clearInterval(checkPagefind), 10000);

    return () => clearInterval(checkPagefind);
  }, []);

  // Keyboard shortcut (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }

      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Search using Pagefind
  useEffect(() => {
    if (!query.trim() || !pagefindReady) {
      return;
    }

    const search = async () => {
      setLoading(true);
      try {
        if (!window.pagefind) {
          console.warn("Pagefind is not loaded yet");
          setLoading(false);
          return;
        }

        const searchResults = await window.pagefind.search(query);

        if (!searchResults || !searchResults.results) {
          console.warn("No search results returned");
          setResults([]);
          setLoading(false);
          return;
        }

        const data: PagefindResultData[] = await Promise.all(
          (searchResults.results as PagefindResult[])
            .slice(0, 5)
            .map((r: PagefindResult) => r.data())
        );

        setResults(
          data.map((item: PagefindResultData) => ({
            id: item.url,
            url: item.url,
            title: item.meta.title || "Untitled",
            excerpt: item.excerpt,
          }))
        );
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(search, 300);
    return () => clearTimeout(debounce);
  }, [query, pagefindReady]);

  // ❌ removed: the "clear results when query is empty" effect

  // Clear results when query becomes empty (derived state approach)
  const displayResults = query.trim() ? results : [];
  const displayLoading = query.trim() && loading;

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex w-full max-w-md items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:border-blue-500 hover:text-gray-900 xl:min-w-xs dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-blue-500 dark:hover:text-gray-100"
        aria-label="Search documentation"
      >
        <SearchIcon />
        <span className="flex-1 text-left text-sm">Search docs...</span>
        <kbd className="flex items-center justify-center rounded border border-gray-300 bg-gray-100 px-2 pt-1 pb-0.5 text-xs font-semibold dark:border-gray-600 dark:bg-gray-700">
          ⌘K
        </kbd>
      </button>
    );
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="animate-in fade-in slide-in-from-top-4 fixed top-1/4 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 duration-200">
        <div className="mx-4 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
          {/* Search Input */}
          <div className="flex items-center gap-3 border-b border-gray-200 p-4 dark:border-gray-800">
            <SearchIcon />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => {
                const value = e.target.value;
                setQuery(value);
                if (!value.trim()) {
                  setResults([]);
                  setLoading(false);
                }
              }}
              placeholder="Search documentation..."
              className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 outline-none dark:text-gray-100 dark:placeholder-gray-400"
            />
            {displayLoading && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Searching...
              </span>
            )}
          </div>

          {/* Results */}
          {displayResults.length > 0 && (
            <div className="max-h-96 overflow-y-auto p-2">
              {displayResults.map(result => (
                <a
                  key={result.id}
                  href={result.url}
                  className="block rounded-md p-3 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="mb-1 font-semibold text-gray-900 dark:text-gray-100">
                    {result.title}
                  </div>
                  <div
                    className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400 [&_mark]:bg-yellow-200 [&_mark]:font-semibold [&_mark]:text-gray-900 dark:[&_mark]:bg-yellow-900/50 dark:[&_mark]:text-gray-100"
                    dangerouslySetInnerHTML={{ __html: result.excerpt }}
                  />
                </a>
              ))}
            </div>
          )}

          {/* Empty State */}
          {query && !displayLoading && displayResults.length === 0 && (
            <div className="p-12 text-center">
              {!pagefindReady ? (
                <>
                  <p className="mb-2 text-gray-900 dark:text-gray-100">
                    Loading search index...
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Please wait a moment
                  </p>
                </>
              ) : (
                <>
                  <p className="mb-2 text-gray-900 dark:text-gray-100">
                    No results found for &quot;{query}&quot;
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Try searching with different keywords
                  </p>
                </>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-gray-200 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-900/50">
            <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-gray-300 bg-white px-1.5 py-0.5 dark:border-gray-700 dark:bg-gray-800">
                  ↑
                </kbd>
                <kbd className="rounded border border-gray-300 bg-white px-1.5 py-0.5 dark:border-gray-700 dark:bg-gray-800">
                  ↓
                </kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-gray-300 bg-white px-1.5 py-0.5 dark:border-gray-700 dark:bg-gray-800">
                  ↵
                </kbd>
                to select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-gray-300 bg-white px-1.5 py-0.5 dark:border-gray-700 dark:bg-gray-800">
                  esc
                </kbd>
                to close
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function SearchIcon() {
  return (
    <svg
      className="size-4 text-gray-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}
