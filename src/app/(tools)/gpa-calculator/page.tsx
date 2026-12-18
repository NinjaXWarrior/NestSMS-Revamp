import { notFound } from "next/navigation";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponentsTools } from "@/components/docs/MdxComponentsTools";
import TableOfContents from "@/components/docs/TableOfContents";
import FaqSection from "@/components/reusable/FAQSection";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { GPA_CALCULATOR_FAQ } from "@/constants/gpaCalculator";
import { getToolDoc } from "@/lib/source";
import GpaCalculator from "./_components/GpaCalculator";

const SLUG = "gpa-calculator";
const TITLE = "GPA Calculator Nepal for Class 10, 11 & 12";
const DESCRIPTION =
  "Calculate your GPA instantly with our free NEB GPA Calculator Nepal for SEE Class 10, Class 11, and Class 12. Simply add subjects and select your grades.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/gpa-calculator",
    siteName: "NestSMS",
    images: [{ url: "/images/seo/nest_sms_og_image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};

export default function GpaCalculatorPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main>
      <div className="relative z-50 pt-24 pb-6 md:pb-16 lg:pt-35!">
        <Container>
          <FlexColumn className="items-center gap-2 text-center">
            <Text as="h1" variant="heading1" weight="semibold" className="max-w-3xl text-slate-900">
              {doc.title}
            </Text>
            <Text variant="paragraphLarge" className="max-w-4xl text-slate-600">
              {doc.description}
            </Text>
          </FlexColumn>
          <div className="mt-6 md:mt-10">
            <GpaCalculator />
          </div>
        </Container>
      </div>

      <Container className="relative z-50 max-w-7xl! py-6 sm:py-12 lg:pb-16!">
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

      <FaqSection faqs={GPA_CALCULATOR_FAQ} />
    </main>
  );
}
