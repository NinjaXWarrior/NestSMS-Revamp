"use client";

import { AnchorProvider, TOCItem, type TOCItemType } from "fumadocs-core/toc";
import { FlexColumn, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  /** Headings extracted from the MDX at build time by fumadocs. */
  toc: TOCItemType[];
  title: string;
}

export default function TableOfContents({ toc, title }: TableOfContentsProps) {
  if (toc.length === 0) return null;

  return (
    <AnchorProvider toc={toc} single>
      <nav aria-label={title} className="sticky top-28">
        <FlexColumn className="gap-0.5 border-l-2 border-slate-200 dark:border-slate-800">
          {toc.map((item) => (
            <TOCItem
              key={item.url}
              href={item.url}
              className={cn(
                "rouf -ml-0.5 border-l-2 border-transparent py-1 text-sm text-slate-500 transition-colors dark:text-slate-400",
                "hover:text-slate-900 dark:hover:text-white",
                "data-[active=true]:border-primary data-[active=true]:text-primary data-[active=true]:font-medium",
                // Nested headings indent; the depth the MDX reports is 2 for h2.
                item.depth > 2 ? "pl-7" : "pl-4",
              )}
            >
              {item.title}
            </TOCItem>
          ))}
        </FlexColumn>
      </nav>
    </AnchorProvider>
  );
}
