import { ChevronUp } from "lucide-react";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import type { SidebarGroup } from "../types";
import { SidebarAccordionItem } from "./SidebarAccordionItem";

interface SidebarAccordionGroupProps {
  group: SidebarGroup;
  onToggle: (groupId: string) => void;
  activeId: string;
  onNavigate: (sectionId: string) => void;
}

export function SidebarAccordionGroup({
  group,
  onToggle,
  activeId,
  onNavigate,
}: SidebarAccordionGroupProps) {
  return (
    <div className="flex flex-col gap-1">
      {/* Group Header */}
      <button
        type="button"
        onClick={() => onToggle(group.id)}
        aria-expanded={group.isOpen}
        className="flex w-full items-center justify-between py-0 pr-2 text-left focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <Text variant="paragraphSmall" className="font-medium text-[#6B7280] capitalize">
            {group.title}
          </Text>
          <ChevronUp
            className={cn(
              "size-4 text-slate-500 transition-transform",
              !group.isOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </div>
        {group.badge && (
          <span className="bg-primary-gradient rounded-full px-2 py-1 text-[12px] font-bold tracking-wide text-white uppercase">
            {group.badge}
          </span>
        )}
      </button>

      {/* Group Items */}
      {group.isOpen && (
        <ul className="mt-2 flex flex-col gap-3 pl-1">
          {group.items.map((item) => (
            <SidebarAccordionItem
              key={item.id}
              item={item}
              activeId={activeId}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
