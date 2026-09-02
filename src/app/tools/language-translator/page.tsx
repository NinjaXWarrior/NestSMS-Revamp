import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import TableOfContents from "@/components/docs/TableOfContents";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import { GENERAL_FAQS } from "@/constants/faq-content";
import { getToolDoc } from "@/lib/source";
import AIFeatureHighlight from "./_components/AIFeatureHighlight";
import TranslatorHeader from "./_components/TranslatorHeader";
import TranslatorInterface from "./_components/TranslatorInterface";

const SLUG = "language-translation";

export function generateMetadata(): Metadata {
  const doc = getToolDoc(SLUG);
  if (!doc) return {};
  return { title: doc.title, description: doc.description };
}

export default function TranslatorPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <>
      <GradientWrapper rootClassName="py-5" src="/temporary/contact-gradient.png">
        <Navbar />
        <Container className="relative z-10 pt-16 md:pt-24">
          <TranslatorHeader />
          <TranslatorInterface />
        </Container>
      </GradientWrapper>

      <Container className="py-6 sm:py-12">
        <AIFeatureHighlight />
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <MdxContent components={mdxComponents} />
            <FeedbackWidget docSlug={SLUG} docTitle={doc.title} />
          </article>
          <aside className="hidden lg:col-span-4 lg:block">
            <TableOfContents toc={doc.toc} title={doc.tocTitle} />
          </aside>
        </div>
      </Container>

      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
