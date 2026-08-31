import type { Metadata } from "next";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { getFaqsByCategory } from "@/lib/source";
import FaqSearch, { FaqItem } from "./_components/FaqSearch";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently Asked Questions",
};

export default function FaqPage() {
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
    <main className="bg-slate-50/50 pb-24">
      <Container className="max-w-3xl! pt-16">
        <FlexColumn className="gap-1">
          <Text variant="labelMedium" className="text-slate-500">
            All Collections &nbsp;›&nbsp; FAQ
          </Text>
          <Text as="h1" variant="displaySmall" weight="semibold" className="mt-4 text-slate-900">
            FAQ
          </Text>
          <Text variant="paragraphMedium" className="text-slate-500">
            Frequently Asked Questions
          </Text>
        </FlexColumn>

        <div className="mt-8">
          <FaqSearch grouped={plainGrouped} />
        </div>
      </Container>
    </main>
  );
}
