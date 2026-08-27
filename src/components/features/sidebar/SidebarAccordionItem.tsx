import { Text } from "@/components/common/layout";
import type { SidebarItem } from "../types";

interface SidebarAccordionItemProps {
  item: SidebarItem;
}

export function SidebarAccordionItem({ item }: SidebarAccordionItemProps) {
  return (
    <li>
      <a
        href={`#${item.id}`}
        className="flex items-center justify-between rounded-md px-2 py-1 text-slate-600 transition-colors"
      >
        <Text variant="paragraphMedium" className="inherit font-medium text-[#212121]">
          {item.label}
        </Text>
        {item.badge && (
          <span className="rounded-full bg-[#1da1f2] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
            {item.badge}
          </span>
        )}
      </a>
    </li>
  );
}
