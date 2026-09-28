import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponentsTools } from "@/components/docs/MdxComponentsTools";
import TableOfContents from "@/components/docs/TableOfContents";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { SMS_LENGTH_FAQ } from "@/constants/sms-length-calculator";
import { getToolDoc } from "@/lib/source";
import SmsLengthToolClient from "./_components/SmsLengthToolClient";

const SLUG = "sms-length";

export const metadata = {
  title: "SMS Character Counter - Count SMS Length, Limit and Price",
  description:
    "Count your SMS characters, check SMS length and character limits, and estimate the price of your message with our free SMS Character Counter.",
  openGraph: {
    title: "SMS Character Counter - Count SMS Length, Limit and Price",
    description:
      "Count your SMS characters, check SMS length and character limits, and estimate the price of your message with our free SMS Character Counter.",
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
    title: "SMS Character Counter - Count SMS Length, Limit and Price",
    description:
      "Count your SMS characters, check SMS length and character limits, and estimate the price of your message with our free SMS Character Counter.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};

export default function SmsLengthPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main>
      <section className="relative z-10 pt-24 pb-6 lg:rounded-t-xl lg:pt-34">
        <div className="flex flex-col items-center justify-center">
          <FlexColumn className="items-center gap-4 text-center">
            <Text as="h1" variant="heading1" weight="semibold" className="max-w-xl text-slate-900">
              {doc.title}
            </Text>
            <Text variant="subHeading" className="max-w-2xl" weight="medium">
              {doc.description}
            </Text>
          </FlexColumn>

          {/* Calculator, price panel, and handset previews share one state. */}
          <div className="mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SmsLengthToolClient />
          </div>
        </div>
      </section>

      <Container className="max-w-7xl! py-6 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
          <article>
            <MdxContent components={mdxComponentsTools} />
            <FeedbackWidget docSlug={SLUG} docTitle={doc.title} />
          </article>
          <aside className="hidden lg:block">
            <TableOfContents toc={doc.toc} title={doc.tocTitle} />
          </aside>
        </div>
      </Container>
      <FaqSection faqs={SMS_LENGTH_FAQ} />
    </main>
  );
}
