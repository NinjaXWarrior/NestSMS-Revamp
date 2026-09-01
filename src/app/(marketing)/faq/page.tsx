"use client";

import { useState } from "react";
import { Container } from "@/components/common/layout";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import { getFaqsByCategory } from "@/lib/source";
import FaqCategorizedList, { FaqItem } from "./_components/FaqCategorizedList";
import FaqHeader from "./_components/FaqHeader";
import FaqSearch from "./_components/FaqSearch";

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const grouped = getFaqsByCategory();

  // Only pass plain, serializable data across the server -> client boundary.
  // FaqDoc carries the compiled MDX component (`body`) and functions like
  // `getText` / `getMDAST`, none of which React can serialize into a Client
  // Component prop — so we map down to exactly what the list UI needs.
  const plainGrouped: Record<string, FaqItem[]> = {};
  for (const [category, docs] of Object.entries(grouped)) {
    plainGrouped[category] = docs.map((doc) => ({
      title: doc.title,
      href: `/faq/${doc.info.path.replace(/\.mdx$/, "")}`,
    }));
  }

  return (
    <GradientWrapper rootClassName="" src="/temporary/contact-gradient.png">
      <Container className="relative z-20 max-w-7xl! pt-28 pb-24">
        <FaqSearch value={query} onQueryChange={setQuery} />
        <FaqHeader />
        <FaqCategorizedList grouped={plainGrouped} query={query} />
      </Container>
    </GradientWrapper>
  );
}
