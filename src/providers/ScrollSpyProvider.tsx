"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface ScrollSpyContextValue {
  activeId: string | null;
}

const ScrollSpyContext = createContext<ScrollSpyContextValue>({
  activeId: null,
});

export const useScrollSpy = () => useContext(ScrollSpyContext);

interface ScrollSpyProviderProps {
  sectionIds: string[];
  children: React.ReactNode;
}

export function ScrollSpyProvider({
  sectionIds,
  children,
}: ScrollSpyProviderProps) {
  const [activeId, setActiveId] = useState<string | null>(
    sectionIds.length > 0 ? sectionIds[0] : null
  );

  useEffect(() => {
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        const intersecting = entries.filter(entry => entry.isIntersecting);
        if (intersecting.length > 0) {
          const topEntry = intersecting.reduce((prev, curr) =>
            prev.boundingClientRect.top < curr.boundingClientRect.top
              ? prev
              : curr
          );
          setActiveId(topEntry.target.id);
        }
      },
      {
        // Only trigger when a section crosses the top 20% of the viewport.
        rootMargin: "-20% 0px -80% 0px",
        threshold: 0,
      }
    );

    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  return (
    <ScrollSpyContext.Provider value={{ activeId }}>
      {children}
    </ScrollSpyContext.Provider>
  );
}
