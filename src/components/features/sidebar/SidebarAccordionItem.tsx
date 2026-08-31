import Link from "next/link";
import { Text } from "@/components/common/layout";
import type { SidebarItem } from "../types";

interface SidebarAccordionItemProps {
  item: SidebarItem;
}

export function SidebarAccordionItem({ item }: SidebarAccordionItemProps) {
  return (
    <li>
      <Link
        href={item.href}
        className="flex items-center justify-between px-2 text-slate-600 transition-colors"
      >
        <Text variant="paragraphMedium" className="inherit font-medium text-[#212121]">
          {item.label}
        </Text>
        {item.badge && (
          <span className="bg-primary rounded-full px-2 py-1 text-[12px] font-bold tracking-wide text-white uppercase">
            {item.badge}
          </span>
        )}
      </Link>
    </li>
  );
}
