"use client";

import { useMemo, useState } from "react";
import { Text } from "@/components/common/layout";
import { SearchBox, SidebarAccordion, SidebarGroup } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function FeatureSidebar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarState, setSidebarState] = useState<SidebarGroup[]>(
    featuresData.sidebar as SidebarGroup[],
  );

  const toggleSidebarGroup = (groupId: string) => {
    setSidebarState((prev) =>
      prev.map((group) => (group.id === groupId ? { ...group, isOpen: !group.isOpen } : group)),
    );
  };

  // Filter sidebar based on search query
  const filteredSidebar = useMemo(() => {
    if (!searchQuery.trim()) {
      return sidebarState;
    }

    const query = searchQuery.toLowerCase();

    return sidebarState
      .map((group) => {
        const filteredItems = group.items.filter((item) => {
          // Check if label matches
          const labelMatch = item.label.toLowerCase().includes(query);

          // Check if any search keyword matches
          const keywordMatch = item.searchKeywords?.some((keyword) =>
            keyword.toLowerCase().includes(query),
          );

          return labelMatch || keywordMatch;
        });

        return {
          ...group,
          items: filteredItems,
          isOpen: filteredItems.length > 0 ? true : group.isOpen,
        };
      })
      .filter((group) => group.items.length > 0); // Only show groups with matching items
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
      <SidebarAccordion groups={filteredSidebar} onToggleGroup={toggleSidebarGroup} />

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
