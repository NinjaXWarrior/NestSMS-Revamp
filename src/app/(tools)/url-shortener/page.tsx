import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Text } from "@/components/common/layout";
import { mdxComponentsTools } from "@/components/docs/MdxComponentsTools";
import TableOfContents from "@/components/docs/TableOfContents";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { URL_SHORTENER_FAQ } from "@/constants/URLShortener";
import { getToolDoc } from "@/lib/source";
import UrlShortenerClient from "./_components/UrlShortenerClient";
import shortenerData from "./url-shortener.json";

const SLUG = "url-shortener";

export const metadata = {
  title: "Best Free URL Shortener - Track & Optimize Links",
  description:
    "Shorten and track your links with NestSMS’s free URL shortener. Create clean, shareable URLs, track clicks, and optimize your SMS campaigns with ease.",
  openGraph: {
    title: "Best Free URL Shortener - Track & Optimize Links",
    description:
      "Shorten and track your links with NestSMS’s free URL shortener. Create clean, shareable URLs, track clicks, and optimize your SMS campaigns with ease.",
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
    title: "Best Free URL Shortener - Track & Optimize Links",
    description:
      "Shorten and track your links with NestSMS’s free URL shortener. Create clean, shareable URLs, track clicks, and optimize your SMS campaigns with ease.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};
export default function UrlShortenerPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;
  return (
    <section className="relative pt-24 lg:pt-35!">
      {/* Decorative subtle clouds background */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/images/shared/clouds-bg.png')] bg-cover bg-top opacity-40 mix-blend-overlay" />

      <Container className="relative z-10 flex flex-col items-center pb-6 sm:pb-12">
        {/* Header */}
        <div className="mx-auto mb-6 max-w-[650px] text-center sm:mb-8 lg:mb-10">
          <Text
            as="h1"
            variant="heading1"
            weight="semibold"
            className="mb-4 tracking-tight text-slate-900"
          >
            {shortenerData.header.title}
          </Text>
          <Text
            variant="subHeading"
            weight={"medium"}
            className="mx-auto max-w-2xl leading-relaxed text-slate-800"
          >
            {shortenerData.header.description}
          </Text>
        </div>

        {/* Client Component for Interactive Parts */}
        <UrlShortenerClient />
      </Container>

      <Container className="max-w-7xl! pb-6 md:pb-16">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
          <article>
            <MdxContent components={mdxComponentsTools} />
            <FeedbackWidget docSlug={SLUG} docTitle={doc.title} />
          </article>
          <aside className="hidden lg:block">
            <TableOfContents toc={doc.toc} title={doc.tocTitle} />
          </aside>
        </div>
      </Container>
      <FaqSection faqs={URL_SHORTENER_FAQ} />
    </section>
  );
}
