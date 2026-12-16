"use client";

import Link from "next/link";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import type { SidebarItem } from "../types";

interface SidebarAccordionItemProps {
  item: SidebarItem;
  activeId: string;
  onNavigate: (sectionId: string) => void;
}

export function SidebarAccordionItem({ item, activeId, onNavigate }: SidebarAccordionItemProps) {
  const isAnchor = item.href.startsWith("#");
  const sectionId = isAnchor ? item.href.slice(1) : "";
  const isActive = isAnchor && sectionId === activeId;

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAnchor) return;
    e.preventDefault();
    // Immediately update active state and lock scroll spy before animation starts
    onNavigate(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <li>
      <Link
        href={item.href}
        onClick={handleAnchorClick}
        className={cn(
          "flex items-center justify-between rounded-md px-2 py-0.5 transition-colors",
          // isActive
          //   ? "border-l-2 border-primary bg-blue-50 pl-[6px]"
          //   : "border-l-2 border-transparent text-slate-600 hover:text-slate-900",
        )}
      >
        <Text
          variant="paragraphSmall"
          className={cn(
            "inherit font-medium transition-colors",
            isActive ? "text-primary" : "text-[#212121]",
          )}
        >
          {item.label}
        </Text>
        {item.badge && (
          <span className="bg-primary-gradient rounded-full px-2 py-1 text-[12px] font-bold tracking-wide text-white uppercase">
            {item.badge}
          </span>
        )}
      </Link>
    </li>
  );
}
