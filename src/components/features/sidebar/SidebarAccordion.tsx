import type { SidebarGroup } from "../types";
import { SidebarAccordionGroup } from "./SidebarAccordionGroup";

interface SidebarAccordionProps {
  groups: SidebarGroup[];
  onToggleGroup: (groupId: string) => void;
}

export function SidebarAccordion({ groups, onToggleGroup }: SidebarAccordionProps) {
  return (
    <nav className="flex flex-col gap-2">
      {groups.map((group) => (
        <SidebarAccordionGroup key={group.id} group={group} onToggle={onToggleGroup} />
      ))}
    </nav>
  );
}
