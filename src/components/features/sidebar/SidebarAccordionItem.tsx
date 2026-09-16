"use client";

import Link from "next/link";
import { Text } from "@/components/common/layout";
import type { SidebarItem } from "../types";

interface SidebarAccordionItemProps {
  item: SidebarItem;
}

export function SidebarAccordionItem({ item }: SidebarAccordionItemProps) {
  const isAnchor = item.href.startsWith("#");

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAnchor) return;
    e.preventDefault();
    const targetId = item.href.slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <li>
      <Link
        href={item.href}
        onClick={handleAnchorClick}
        className="flex items-center justify-between px-2 text-slate-600 transition-colors"
      >
        <Text variant="paragraphSmall" className="inherit font-medium text-[#212121]">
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
