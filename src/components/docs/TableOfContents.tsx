"use client";

import { AnchorProvider, TOCItem, type TOCItemType } from "fumadocs-core/toc";
import { FlexColumn, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  /** Headings extracted from the MDX at build time by fumadocs. */
  toc: TOCItemType[];
  title: string;
}

/**
 * The sticky heading rail beside the article.
 *
 * `AnchorProvider` watches the headings as they scroll through the viewport and
 * marks the current one; `TOCItem` renders an anchor that receives
 * `data-active` when its heading is the one on screen. Both come from
 * `fumadocs-core` and ship no styling of their own, so the look below is
 * entirely this project's.
 */
export default function TableOfContents({ toc, title }: TableOfContentsProps) {
  if (toc.length === 0) return null;

  return (
    <AnchorProvider toc={toc} single>
      <nav aria-label={title} className="sticky top-28">
        <Text
          variant="labelMedium"
          weight="semibold"
          className="mb-4 text-slate-900"
        >
          {title}
        </Text>
        <FlexColumn className="gap-1 border-l border-slate-200">
          {toc.map(item => (
            <TOCItem
              key={item.url}
              href={item.url}
              className={cn(
                "-ml-px border-l-2 border-transparent py-1.5 text-sm text-slate-500 transition-colors",
                "hover:text-slate-900",
                "data-[active=true]:border-blue-600 data-[active=true]:font-medium data-[active=true]:text-blue-600",
                // Nested headings indent; the depth the MDX reports is 2 for h2.
                item.depth > 2 ? "pl-7" : "pl-4"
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
