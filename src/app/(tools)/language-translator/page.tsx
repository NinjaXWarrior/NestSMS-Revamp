import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/layout";
import { mdxComponentsTools } from "@/components/docs/MdxComponentsTools";
import TableOfContents from "@/components/docs/TableOfContents";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { LANGUAGE_TRANSLATOR_FAQ } from "@/constants/language-translator";
import { getToolDoc } from "@/lib/source";
import AIFeatureHighlight from "./_components/AIFeatureHighlight";
import TranslatorHeader from "./_components/TranslatorHeader";
import TranslatorInterface from "./_components/TranslatorInterface";

const SLUG = "language-translation";

export const metadata = {
  title: " English to Nepali SMS Converter - Convert Messages Easily",
  description:
    "Convert English messages to Nepali SMS easily with our free online converter. Translate your text quickly and prepare Nepali messages for sending with ease.",
  openGraph: {
    title: " English to Nepali SMS Converter - Convert Messages Easily",
    description:
      "Convert English messages to Nepali SMS easily with our free online converter. Translate your text quickly and prepare Nepali messages for sending with ease.",
    url: "/images/seo/nest_sms_og_image.png",
    siteName: "NestSMS",
    images: [
      {
        url: "/images/seo/nest_sms_og_image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: " English to Nepali SMS Converter - Convert Messages Easily",
    description:
      "Convert English messages to Nepali SMS easily with our free online converter. Translate your text quickly and prepare Nepali messages for sending with ease.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};
export default function TranslatorPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <>
      <Navbar />
      <Container className="relative z-10 pt-20 sm:pt-24 lg:pt-35!">
        <TranslatorHeader />
        <TranslatorInterface />
      </Container>
      <Container className="py-6 sm:py-12 lg:pb-16!">
        <AIFeatureHighlight />
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <MdxContent components={mdxComponentsTools} />
            <FeedbackWidget docSlug={SLUG} docTitle={doc.title} />
          </article>
          <aside className="hidden lg:col-span-4 lg:block">
            <TableOfContents toc={doc.toc} title={doc.tocTitle} />
          </aside>
        </div>
      </Container>
      <FaqSection faqs={LANGUAGE_TRANSLATOR_FAQ} />
    </>
  );
}
