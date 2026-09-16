"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Text } from "@/components/common/layout";
import { SearchBox, SidebarAccordion, SidebarGroup } from "@/components/features";
import featuresData from "@/data/features-page.json";

// scroll-mt-24 = 96px. Add 8px buffer to absorb sub-pixel rendering differences
// so a freshly-navigated section (top ≈ 96px) reliably passes the threshold.
const SCROLL_OFFSET = 104;

// Fallback lock duration for browsers that don't support the `scrollend` event.
// Must be generous enough for long-distance smooth scrolls.
const SCROLL_LOCK_FALLBACK_MS = 1500;

// All anchor section IDs derived from sidebar data (strips leading "#")
const SECTION_IDS = featuresData.sidebar
  .flatMap((group) => group.items)
  .map((item) => item.href.replace(/^#/, ""))
  .filter(Boolean);

/** Returns the deepest section whose top edge has scrolled past SCROLL_OFFSET */
function getActiveSection(): string {
  let current = "";
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    // strict less-than: top must be *below* the threshold line
    if (el.getBoundingClientRect().top < SCROLL_OFFSET) {
      current = id;
    }
  }
  return current;
}

export default function FeatureSidebar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarState, setSidebarState] = useState<SidebarGroup[]>(
    featuresData.sidebar as SidebarGroup[],
  );
  const [activeId, setActiveId] = useState<string>("");

  // When true the scroll spy is paused (we're inside a click-initiated smooth scroll)
  const lockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Cleanup fn for the `scrollend` listener, if one is registered
  const scrollEndCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (lockedRef.current) return;
      setActiveId(getActiveSection());
    };

    handleScroll(); // evaluate on mount
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      scrollEndCleanupRef.current?.();
    };
  }, []);

  /**
   * Called by SidebarAccordionItem the instant a link is clicked.
   * Immediately highlights the target and freezes the scroll spy until the
   * smooth-scroll animation fully completes (detected via `scrollend` event).
   */
  const handleNavigate = useCallback((sectionId: string) => {
    // 1. Instantly highlight the clicked item
    setActiveId(sectionId);

    // 2. Freeze spy so in-flight scroll events can't override the highlight
    lockedRef.current = true;

    // Clean up any previous lock artifacts
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    scrollEndCleanupRef.current?.();

    const releaseLock = () => {
      lockedRef.current = false;
      lockTimerRef.current = null;
      scrollEndCleanupRef.current = null;
    };

    // 3a. Preferred: release the lock precisely when scroll animation ends
    if ("onscrollend" in window) {
      const onScrollEnd = () => {
        if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
        releaseLock();
      };
      window.addEventListener("scrollend", onScrollEnd, { once: true });
      scrollEndCleanupRef.current = () => window.removeEventListener("scrollend", onScrollEnd);

      // Safety net: if scrollend never fires (edge case), release after fallback ms
      lockTimerRef.current = setTimeout(() => {
        scrollEndCleanupRef.current?.();
        releaseLock();
      }, SCROLL_LOCK_FALLBACK_MS);
    } else {
      // 3b. Fallback for browsers without scrollend (Safari < 17.4)
      lockTimerRef.current = setTimeout(releaseLock, SCROLL_LOCK_FALLBACK_MS);
    }
  }, []);

  const toggleSidebarGroup = (groupId: string) => {
    setSidebarState((prev) =>
      prev.map((group) => (group.id === groupId ? { ...group, isOpen: !group.isOpen } : group)),
    );
  };

  const filteredSidebar = useMemo(() => {
    if (!searchQuery.trim()) return sidebarState;

    const query = searchQuery.toLowerCase();

    return sidebarState
      .map((group) => {
        const filteredItems = group.items.filter((item) => {
          const labelMatch = item.label.toLowerCase().includes(query);
          const keywordMatch = item.searchKeywords?.some((kw) => kw.toLowerCase().includes(query));
          return labelMatch || keywordMatch;
        });

        return {
          ...group,
          items: filteredItems,
          isOpen: filteredItems.length > 0 ? true : group.isOpen,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [searchQuery, sidebarState]);

  return (
    <aside className="top-10 flex h-fit flex-col gap-6 lg:sticky lg:col-span-3">
      {/* Search Box */}
      <div className="flex flex-col gap-4">
        <Text variant="paragraphLarge" weight="bold" className="text-slate-900">
          All Features
        </Text>
        <SearchBox value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Navigation Accordion */}
      <SidebarAccordion
        groups={filteredSidebar}
        onToggleGroup={toggleSidebarGroup}
        activeId={activeId}
        onNavigate={handleNavigate}
      />

      {/* No Results Message */}
      {searchQuery.trim() && filteredSidebar.length === 0 && (
        <div className="py-8 text-center">
          <Text variant="paragraphSmall" className="text-slate-500">
            No features found for - {searchQuery}
          </Text>
        </div>
      )}
    </aside>
  );
}
