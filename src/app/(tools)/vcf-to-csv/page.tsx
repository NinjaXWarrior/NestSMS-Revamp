import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponentsTools } from "@/components/docs/MdxComponentsTools";
import TableOfContents from "@/components/docs/TableOfContents";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { VCF_TO_CSV_FAQ } from "@/constants/VCFtoCSV";
import { getToolDoc } from "@/lib/source";
import VcfToCsvClient from "./_components/VcfToCsvClient";

const SLUG = "vcf-to-csv";

export const metadata = {
  title: "VCF to CSV Converter Online - Convert Contacts Easily",
  description:
    "Convert VCF files to CSV online with our free VCF to CSV converter. Easily export your contacts to CSV format without installing any software.",
  openGraph: {
    title: "VCF to CSV Converter Online - Convert Contacts Easily",
    description:
      "Convert VCF files to CSV online with our free VCF to CSV converter. Easily export your contacts to CSV format without installing any software.",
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
    title: "VCF to CSV Converter Online - Convert Contacts Easily",
    description:
      "Convert VCF files to CSV online with our free VCF to CSV converter. Easily export your contacts to CSV format without installing any software.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};
export default function VcfToCsvPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main>
      <div className="relative z-50 rounded-t-xl pt-32 pb-6 md:pb-16 lg:m-2 lg:pt-35!">
        <Container>
          <div className="flex flex-col items-center justify-center">
            <FlexColumn className="items-center gap-2 text-center">
              <Text
                as="h1"
                variant="heading1"
                weight="semibold"
                className="max-w-3xl text-slate-900"
              >
                {doc.title}
              </Text>
              <Text variant="paragraphLarge" className="max-w-2xl text-slate-600">
                {doc.description}
              </Text>
            </FlexColumn>

            {/* Parsing runs in the browser — no upload, so no server component here. */}
            <div className="mt-6 w-full max-w-4xl px-4 sm:px-6 md:mt-10 lg:px-8">
              <VcfToCsvClient />
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative z-50 max-w-7xl! py-12 lg:pb-16!">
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

      <FaqSection faqs={VCF_TO_CSV_FAQ} />
    </main>
  );
}
