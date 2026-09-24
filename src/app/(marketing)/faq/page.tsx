import { Container } from "@/components/common/layout";
import { getFaqsByCategory } from "@/lib/source";
import FaqAccordionWrapper from "./_components/FaqAccordionWrapper";
import FaqHeader from "./_components/FaqHeader";
import FAQSchema from "./_components/FAQSchema";
import TopGradient from "./_components/TopGradient";

export default function FaqPage() {
  const grouped = getFaqsByCategory();

  // Extract only serializable data from FaqDoc objects
  const serializableGrouped = Object.entries(grouped).reduce(
    (acc, [category, docs]) => {
      acc[category] = docs.map((doc) => ({
        title: doc.title,
        slug: doc.info.path.replace(/\.mdx$/, ""),
        category: doc.category,
      }));
      return acc;
    },
    {} as Record<string, Array<{ title: string; slug: string; category: string }>>,
  );

  return (
    <>
      <FAQSchema />
      <TopGradient />
      <Container className="z-50 max-w-5xl! pt-24 pb-12 lg:pt-32">
        <div className="relative z-20">
          <FaqHeader />
          <FaqAccordionWrapper grouped={serializableGrouped} />
        </div>
      </Container>
    </>
  );
}
