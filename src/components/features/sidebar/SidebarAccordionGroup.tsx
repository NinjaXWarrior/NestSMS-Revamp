import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import type { SidebarGroup } from "../types";
import { SidebarAccordionItem } from "./SidebarAccordionItem";

interface SidebarAccordionGroupProps {
  group: SidebarGroup;
  onToggle: (groupId: string) => void;
}

export function SidebarAccordionGroup({ group, onToggle }: SidebarAccordionGroupProps) {
  return (
    <div className="flex flex-col">
      {/* Group Header */}
      <button
        onClick={() => onToggle(group.id)}
        className="flex w-full items-center justify-between py-0 pr-2 text-left focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <Text variant="paragraphMedium" className="font-medium text-[#6B7280] capitalize">
            {group.title}
          </Text>
          <Icon
            name="lucide:chevron-up"
            className={cn(
              "h-3 w-3 text-slate-400 transition-transform",
              !group.isOpen && "rotate-180",
            )}
          />
        </div>
        {group.badge && (
          <span className="bg-primary rounded-full px-2 py-1 text-[12px] font-bold tracking-wide text-white uppercase">
            {group.badge}
          </span>
        )}
      </button>

      {/* Group Items */}
      {group.isOpen && (
        <ul className="mt-2 flex flex-col gap-2 pl-2">
          {group.items.map((item) => (
            <SidebarAccordionItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
