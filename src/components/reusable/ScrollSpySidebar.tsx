"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { useScrollSpy } from "@/providers/ScrollSpyProvider";

export interface ScrollSpySidebarItem {
  id: string;
  label: string;
}

interface ScrollSpySidebarProps {
  items: ScrollSpySidebarItem[];
  title?: string;
  className?: string;
}

export default function ScrollSpySidebar({
  items,
  title,
  className,
}: ScrollSpySidebarProps) {
  const { activeId } = useScrollSpy();
  const listRef = useRef<HTMLUListElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    top: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    if (!activeId || !listRef.current) return;
    const activeIndex = items.findIndex(item => item.id === activeId);
    if (activeIndex === -1) return;

    const activeElement = listRef.current.children[activeIndex] as HTMLElement;
    if (activeElement) {
      setIndicatorStyle({
        top: activeElement.offsetTop,
        height: activeElement.offsetHeight,
      });
    }
  }, [activeId, items]);

  return (
    <div className={cn("relative", className)}>
      <div className="sticky top-20">
        <div className="relative pl-6">
          {/* Track */}
          <div className="absolute top-0 left-0 h-full w-1 rounded-full bg-gray-100">
            {/* Sliding indicator */}
            <div
              className="absolute left-0 w-full rounded-full bg-blue-500 transition-all duration-300"
              style={{
                top: indicatorStyle.top,
                height: indicatorStyle.height,
              }}
            />
          </div>

          {title && (
            <Text
              variant="labelLarge"
              weight="bold"
              className="mb-4 tracking-wider text-slate-900 uppercase"
            >
              {title}
            </Text>
          )}

          <ul ref={listRef} className="flex flex-col gap-3">
            {items.map(item => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group flex items-center gap-2 transition-colors",
                      isActive
                        ? "font-medium text-blue-600"
                        : "text-slate-600 hover:text-blue-600"
                    )}
                  >
                    <Text variant="paragraphSmall" className="inherit">
                      {item.label}
                    </Text>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
