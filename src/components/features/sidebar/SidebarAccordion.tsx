import type { SidebarGroup } from "../types";
import { SidebarAccordionGroup } from "./SidebarAccordionGroup";

interface SidebarAccordionProps {
  groups: SidebarGroup[];
  onToggleGroup: (groupId: string) => void;
  activeId: string;
  onNavigate: (sectionId: string) => void;
}

export function SidebarAccordion({
  groups,
  onToggleGroup,
  activeId,
  onNavigate,
}: SidebarAccordionProps) {
  return (
    <nav aria-label="Feature sections" className="flex flex-col gap-4">
      {groups.map((group) => (
        <SidebarAccordionGroup
          key={group.id}
          group={group}
          onToggle={onToggleGroup}
          activeId={activeId}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}
