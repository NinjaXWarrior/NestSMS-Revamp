"use client";

import { useEffect, useState, type ReactNode } from "react";
import { DynamicToc } from "./dynamic-toc";
import { ScrollableSidebar } from "./scrollable-sidebar";

interface AdaptiveLayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function AdaptiveLayout({ sidebar, children }: AdaptiveLayoutProps) {
  const [hasTocContent, setHasTocContent] = useState(false);

  useEffect(() => {
    // Check if page has any h2 or h3 headings
    const checkForHeadings = () => {
      const article = document.querySelector(".docs-content");
      if (!article) {
        setHasTocContent(false);
        return;
      }

      const headings = article.querySelectorAll("h2, h3");
      const hasValidHeadings = Array.from(headings).some(
        heading => heading.id && heading.textContent
      );

      setHasTocContent(hasValidHeadings);
    };

    // Initial check
    checkForHeadings();

    // Re-check when content changes
    const observer = new MutationObserver(checkForHeadings);
    const article = document.querySelector(".docs-content");

    if (article) {
      observer.observe(article, {
        childList: true,
        subtree: true,
      });
    }

    // Also check after a short delay to ensure content is loaded
    const timeout = setTimeout(checkForHeadings, 100);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className={`container mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] ${
        hasTocContent ? "xl:grid-cols-[280px_1fr_250px]" : ""
      }`}
    >
      {/* Left Sidebar */}
      <aside className="dark:bg-background hidden border-r border-gray-200 bg-white lg:block dark:border-gray-800">
        <ScrollableSidebar>{sidebar}</ScrollableSidebar>
      </aside>

      {/* Main Content */}
      <main className="dark:bg-background min-w-0 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-8 md:px-8 lg:py-12">
          <article className="docs-content">{children}</article>
        </div>
      </main>

      {/* Right TOC - Only show if content has headings */}
      {hasTocContent && (
        <aside className="dark:bg-background hidden bg-white xl:block dark:border-gray-800">
          <ScrollableSidebar>
            <DynamicToc />
          </ScrollableSidebar>
        </aside>
      )}
    </div>
  );
}
