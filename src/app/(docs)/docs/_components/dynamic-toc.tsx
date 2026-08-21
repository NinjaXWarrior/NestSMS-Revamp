"use client";

import { useEffect, useRef, useState } from "react";

interface TocItem {
  id: string;
  title: string;
  level: number;
}

export function DynamicToc() {
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const itemRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});

  // Extract headings from the page
  useEffect(() => {
    const extractHeadings = () => {
      const article = document.querySelector(".docs-content");
      if (!article) return;

      const headings = article.querySelectorAll("h1, h2, h3, h4, h5, h6");
      const items: TocItem[] = [];

      headings.forEach(heading => {
        const id = heading.id;
        const title = heading.textContent || "";
        const level = parseInt(heading.tagName.substring(1));

        // Only include h2 and h3 for cleaner TOC
        if (id && (level === 2 || level === 3)) {
          items.push({ id, title, level });
        }
      });

      setTocItems(items);
    };

    // Initial extraction
    extractHeadings();

    // Re-extract if content changes (for dynamic content)
    const observer = new MutationObserver(extractHeadings);
    const article = document.querySelector(".docs-content");

    if (article) {
      observer.observe(article, {
        childList: true,
        subtree: true,
      });
    }

    return () => observer.disconnect();
  }, []);

  // Scroll-based active section detection
  useEffect(() => {
    if (tocItems.length === 0) return;

    const updateActiveSection = () => {
      const headingElements = tocItems
        .map(item => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      // Find the heading that's currently visible in the viewport
      // Check from top to bottom and select the one that's passed or currently visible
      let currentActiveId = tocItems[0]?.id || ""; // Default to first section

      // Get scroll position
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Check if we're near the bottom of the page (within 100px)
      const isNearBottom =
        scrollPosition + windowHeight >= documentHeight - 100;

      if (isNearBottom) {
        // If near bottom, activate the last section
        currentActiveId = tocItems[tocItems.length - 1]?.id || currentActiveId;
      } else {
        // Otherwise, find the heading that's currently in view
        for (let i = headingElements.length - 1; i >= 0; i--) {
          const element = headingElements[i];
          const rect = element.getBoundingClientRect();

          // If heading is above the top 150px of viewport, it's the active section
          if (rect.top <= 150) {
            currentActiveId = element.id;
            break;
          }
        }
      }

      setActiveId(currentActiveId);
    };

    // Delay initial update to prevent jumping animation
    const initTimer = setTimeout(() => {
      updateActiveSection();
      setIsInitialized(true);
    }, 100);

    // Update on scroll with throttling
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Also update on resize
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [tocItems]);

  // Update indicator position
  useEffect(() => {
    if (activeId && itemRefs.current[activeId]) {
      const activeElement = itemRefs.current[activeId];
      const navElement = activeElement?.closest("nav");

      if (activeElement && navElement) {
        const navRect = navElement.getBoundingClientRect();
        const itemRect = activeElement.getBoundingClientRect();

        const top = itemRect.top - navRect.top;
        const height = itemRect.height;

        setIndicatorStyle({ top, height });
      }
    }
  }, [activeId]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);

    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  // Don't render if no headings found
  if (tocItems.length === 0) {
    return null;
  }

  return (
    <nav className="relative pb-8 pl-5">
      <h4 className="mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
        On this page
      </h4>

      {/* Background border track */}
      <div className="absolute top-[2.5rem] bottom-8 left-5 w-px rounded-full bg-gray-200 dark:bg-gray-800" />

      {/* Animated indicator - perfectly overlaps the border */}
      <div
        className={`absolute w-px rounded-full bg-blue-500 dark:bg-blue-400 ${
          isInitialized ? "transition-all duration-300 ease-out" : ""
        }`}
        style={{
          left: "1.25rem",
          top: `${indicatorStyle.top}px`,
          height: `${indicatorStyle.height}px`,
          opacity: activeId && isInitialized ? 1 : 0,
        }}
      />

      <ul className="relative space-y-2.5 text-sm">
        {tocItems.map(item => {
          const isActive = activeId === item.id;
          const isNested = item.level === 3;

          return (
            <li
              key={item.id}
              ref={el => {
                itemRefs.current[item.id] = el;
              }}
            >
              <a
                href={`#${item.id}`}
                onClick={e => handleClick(e, item.id)}
                className={`block transition-all duration-200 ${
                  isNested
                    ? isActive
                      ? "pl-6 font-medium text-blue-600 dark:text-blue-400"
                      : "pl-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                    : isActive
                      ? "pl-3 font-medium text-blue-600 dark:text-blue-400"
                      : "pl-3 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
                }`}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
