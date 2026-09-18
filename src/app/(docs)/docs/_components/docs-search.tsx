"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useDocsSearch } from "fumadocs-core/search/client";
import Icon from "@/components/common/icon";

/**
 * The ⌘K search dialog.
 *
 * `useDocsSearch` debounces the query and hits `/api/search`, which indexes the
 * same pages the sidebar lists. Results arrive as a flat list of pages,
 * headings, and matching text; `breadcrumbs` tells the reader which page a
 * heading belongs to.
 */
export function DocsSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { search, setSearch, query } = useDocsSearch({ type: "fetch" });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      // Lock body scroll while the modal is open; restore on close / unmount.
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [isOpen]);

  // `'empty'` means the query was blank, so there is nothing to report.
  const results = Array.isArray(query.data) ? query.data : [];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex w-full max-w-md items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:border-blue-500 hover:text-gray-900 xl:min-w-xs dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-blue-500 dark:hover:text-gray-100"
        aria-label="Search documentation"
      >
        <Icon name="lucide:search" />
        <span className="flex-1 text-left text-sm">Search docs...</span>
        <kbd className="flex items-center justify-center rounded border border-gray-300 bg-gray-100 px-2 pt-1 pb-0.5 text-xs font-semibold dark:border-gray-600 dark:bg-gray-700 dark:text-white!">
          CTL + K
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
            <Icon name="lucide:search" className="size-5 dark:text-white" />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documentation..."
              className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 outline-none dark:text-gray-100 dark:placeholder-gray-400"
            />
            {query.isLoading && (
              <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Icon name="bx:loader-alt" className="animate-spin dark:text-white" /> Searching...
              </span>
            )}
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="max-h-96 overflow-y-auto p-2">
              {results.map((result) => (
                <Link
                  key={result.id}
                  href={result.url}
                  className="block rounded-md p-3 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => setIsOpen(false)}
                >
                  {/* content is a string that may contain <mark> HTML tags
                      from fumadocs for query highlighting — use
                      dangerouslySetInnerHTML so they are parsed, not shown
                      as raw markup. The content comes from the local MDX
                      index (not user input), so this is safe. */}
                  <div
                    className="mb-1 font-semibold text-gray-900 dark:text-gray-100"
                    dangerouslySetInnerHTML={{ __html: result.content }}
                  />
                  {result.breadcrumbs && result.breadcrumbs.length > 0 && (
                    <div
                      className="text-sm text-gray-600 dark:text-gray-400"
                      dangerouslySetInnerHTML={{
                        __html: result.breadcrumbs.join(" › "),
                      }}
                    />
                  )}
                </Link>
              ))}
            </div>
          )}

          {/* Empty State */}
          {search.trim() && !query.isLoading && results.length === 0 && (
            <div className="p-12 text-center">
              <p className="mb-2 text-gray-900 dark:text-gray-100">
                No results found for &quot;{search}&quot;
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Try searching with different keywords
              </p>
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
