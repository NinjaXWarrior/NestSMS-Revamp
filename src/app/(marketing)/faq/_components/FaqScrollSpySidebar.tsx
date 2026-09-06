"use client";

import { useEffect, useRef, useState } from "react";

interface TocItem {
  id: string;
  title: string;
  level: number;
}

/**
 * A right-side sticky scroll-spy sidebar for FAQ detail pages.
 *
 * It dynamically reads h1-h4 headings inside `.faq-article`, tracks
 * which one is visible while the user scrolls, and highlights it with
 * an animated blue indicator — matching the pattern used in /docs.
 */
export default function FaqScrollSpySidebar() {
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const itemRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});

  // ── 1. Extract headings from the article ──────────────────────────────────
  useEffect(() => {
    const extractHeadings = () => {
      const article = document.querySelector(".faq-article");
      if (!article) return;

      const headings = article.querySelectorAll("h1, h2, h3, h4");
      const items: TocItem[] = [];

      headings.forEach((heading) => {
        const id = heading.id;
        const title = heading.textContent ?? "";
        const level = parseInt(heading.tagName.substring(1));

        if (id && level >= 1 && level <= 4) {
          items.push({ id, title, level });
        }
      });

      setTocItems(items);
    };

    extractHeadings();

    // Re-extract if the MDX content changes (dynamic rendering edge-cases)
    const article = document.querySelector(".faq-article");
    if (!article) return;

    const observer = new MutationObserver(extractHeadings);
    observer.observe(article, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  // ── 2. Scroll-spy: track which heading is in view ─────────────────────────
  useEffect(() => {
    if (tocItems.length === 0) return;

    const updateActiveSection = () => {
      const headingElements = tocItems
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const isNearBottom = scrollY + windowHeight >= docHeight - 100;

      let currentId = tocItems[0]?.id ?? "";

      if (isNearBottom) {
        currentId = tocItems[tocItems.length - 1]?.id ?? currentId;
      } else {
        for (let i = headingElements.length - 1; i >= 0; i--) {
          if (headingElements[i].getBoundingClientRect().top <= 120) {
            currentId = headingElements[i].id;
            break;
          }
        }
      }

      setActiveId(currentId);
    };

    const timer = setTimeout(() => {
      updateActiveSection();
      setIsInitialized(true);
    }, 100);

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
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [tocItems]);

  // ── 3. Animate the indicator pill ────────────────────────────────────────
  useEffect(() => {
    if (!activeId || !itemRefs.current[activeId]) return;

    const activeEl = itemRefs.current[activeId];
    const navEl = activeEl?.closest("nav");

    if (activeEl && navEl) {
      const navRect = navEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        top: itemRect.top - navRect.top,
        height: itemRect.height,
      });
    }
  }, [activeId]);

  // ── 4. Smooth-scroll on click ─────────────────────────────────────────────
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  if (tocItems.length === 0) return null;

  return (
    <nav aria-label="On this page" className="relative pb-8 pl-5">
      {/* Track */}
      <div className="absolute top-10 bottom-8 left-5 w-px rounded-full bg-slate-200" />

      {/* Animated indicator */}
      <div
        className={`absolute w-px rounded-full bg-blue-500 ${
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
        {tocItems.map((item) => {
          const isActive = activeId === item.id;
          // h2 → no indent, h3 → indent, h4 → more indent
          const indent = item.level <= 2 ? "pl-3" : item.level === 3 ? "pl-6" : "pl-9";

          return (
            <li
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
            >
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`block truncate transition-all duration-200 ${indent} ${
                  isActive ? "font-medium text-blue-600" : "text-slate-500 hover:text-slate-900"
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
