import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponentsTools } from "@/components/docs/MdxComponentsTools";
import TableOfContents from "@/components/docs/TableOfContents";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { UNICODE_LENGTH_FAQ } from "@/constants/sms-unicode-checker";
import { getToolDoc } from "@/lib/source";
import UnicodeToolClient from "./_components/UnicodeToolClient";

const SLUG = "unicode-length";

export const metadata = {
  title: "SMS Character Counter - Count SMS Length, Limit and Price",
  description:
    "Check your SMS for Unicode characters, encoding, and character limits. Use our free SMS Unicode Checker to see how your message will be counted before sending.",
  openGraph: {
    title: "SMS Character Counter - Count SMS Length, Limit and Price",
    description:
      "Check your SMS for Unicode characters, encoding, and character limits. Use our free SMS Unicode Checker to see how your message will be counted before sending.",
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
      "Check your SMS for Unicode characters, encoding, and character limits. Use our free SMS Unicode Checker to see how your message will be counted before sending.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};

export default function UnicodeLengthPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main>
      <section className="rounded-t-xl pt-24 sm:pt-32 md:pb-12">
        <Container>
          <div className="flex flex-col items-center justify-center">
            <FlexColumn className="items-center gap-3 text-center">
              <Text as="h1" variant="heading1" weight="semibold" className="text-slate-900">
                {doc.title}
              </Text>
              <Text
                variant="subHeading"
                className="max-w-2xl text-lg font-medium text-[#666666] sm:text-black! md:text-xl"
              >
                {doc.description}
              </Text>
            </FlexColumn>

            {/* Combined client section containing both the tool and the grid */}
            <div className="mt-1 w-full max-w-7xl">
              <UnicodeToolClient />
            </div>
          </div>
        </Container>
      </section>

      <Container className="max-w-7xl! py-8 lg:pb-16!">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
          <article>
            <MdxContent components={mdxComponentsTools} />
            <FeedbackWidget docSlug={SLUG} docTitle={doc.title} />
          </article>
          <aside className="hidden pt-8 lg:block">
            <TableOfContents toc={doc.toc} title={doc.tocTitle} />
          </aside>
        </div>
      </Container>

      <FaqSection faqs={UNICODE_LENGTH_FAQ} />
    </main>
  );
}
