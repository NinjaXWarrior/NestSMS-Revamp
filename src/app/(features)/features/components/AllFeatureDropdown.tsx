"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Text } from "@/components/common/layout";
import featuresData from "@/data/features-page.json";

export function AllFeatureDropdown() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const handleLinkClick = (href: string) => {
    detailsRef.current?.removeAttribute("open");
    if (href.startsWith("#")) {
      document
        .getElementById(href.slice(1))
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <details ref={detailsRef} className="group relative">
      <summary className="flex w-full cursor-pointer list-none items-center justify-between rounded-md border border-slate-200 bg-transparent px-4 py-2.5 font-medium marker:content-none">
        All Features
        <ChevronDown
          className="size-4 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>

      <div className="absolute top-full right-0 left-0 z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-md border border-slate-200 bg-white p-5 shadow-2xl">
        {featuresData.sidebar.map((group) => (
          <div key={group.id} className="mb-4 last:mb-0">
            <Text as="p" variant="paragraphLarge" weight="semibold" className="mb-2">
              {group.title}
            </Text>
            <ul>
              {group.items.map((item) => (
                <li key={item.id} className="mb-1">
                  <Link
                    href={item.href}
                    className="block rounded px-1 py-1 font-medium text-gray-800 hover:bg-slate-50 hover:underline focus-visible:outline-2 focus-visible:outline-sky-700"
                    onClick={(event) => {
                      if (item.href.startsWith("#")) event.preventDefault();
                      handleLinkClick(item.href);
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
