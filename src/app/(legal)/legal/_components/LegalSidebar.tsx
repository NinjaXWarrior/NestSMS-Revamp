"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface SidebarItem {
  title: string;
  href: string;
}

interface LegalSidebarProps {
  items: SidebarItem[];
}

export default function LegalSidebar({ items }: LegalSidebarProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Legal documents" className="space-y-1">
      <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
        Legal Documents
      </p>
      {items.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "block rounded-md px-3 py-2 text-sm transition-colors",
              isActive
                ? "bg-blue-50 font-medium text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
