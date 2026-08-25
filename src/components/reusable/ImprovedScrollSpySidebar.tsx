"use client";

import { useEffect, useRef, useState } from "react";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

export interface ScrollSpySidebarItem {
  id: string;
  label: string;
}

interface ImprovedScrollSpySidebarProps {
  items: ScrollSpySidebarItem[];
  title?: string;
  className?: string;
}

export default function ImprovedScrollSpySidebar({
  items,
  title,
  className,
}: ImprovedScrollSpySidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "");
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const itemRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});

  // Scroll-based active section detection
  useEffect(() => {
    if (items.length === 0) return;

    const updateActiveSection = () => {
      const sectionElements = items
        .map(item => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      // Find the section that's currently visible in the viewport
      let currentActiveId = items[0]?.id || "";

      // Get scroll position
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Check if we're near the bottom of the page (within 100px)
      const isNearBottom =
        scrollPosition + windowHeight >= documentHeight - 100;

      if (isNearBottom) {
        // If near bottom, activate the last section
        currentActiveId = items[items.length - 1]?.id || currentActiveId;
      } else {
        // Otherwise, find the section that's currently in view
        for (let i = sectionElements.length - 1; i >= 0; i--) {
          const element = sectionElements[i];
          const rect = element.getBoundingClientRect();

          // If section is above the top 150px of viewport, it's the active section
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
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [items]);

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

  return (
    <div className={cn("relative", className)}>
      <div className="sticky top-20">
        <nav className="relative pl-6">
          {title && (
            <Text
              variant="labelLarge"
              weight="bold"
              className="mb-4 tracking-wider text-slate-900 uppercase"
            >
              {title}
            </Text>
          )}

          {/* Background border track */}
          <div className="absolute top-0 bottom-0 left-0 w-1 rounded-full bg-gray-100" />

          {/* Animated indicator - perfectly overlaps the border */}
          <div
            className={`absolute left-0 w-1 rounded-full bg-blue-500 ${
              isInitialized ? "transition-all duration-300 ease-out" : ""
            }`}
            style={{
              top: `${indicatorStyle.top}px`,
              height: `${indicatorStyle.height}px`,
              opacity: activeId && isInitialized ? 1 : 0,
            }}
          />

          <ul className="relative flex flex-col gap-3">
            {items.map(item => {
              const isActive = activeId === item.id;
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
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group flex items-center gap-2 transition-colors duration-200",
                      isActive
                        ? "font-medium text-blue-600"
                        : "text-slate-600 hover:text-blue-600"
                    )}
                  >
                    <Text variant="paragraphSmall" className="inherit">
                      {item.label}
                    </Text>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
