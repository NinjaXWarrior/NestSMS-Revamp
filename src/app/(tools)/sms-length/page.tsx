import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SmsLengthToolClient from "@/app/(tools)/sms-length/_components/SmsLengthToolClient";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import TableOfContents from "@/components/docs/TableOfContents";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { getToolDoc } from "@/lib/source";

const SLUG = "sms-length";

export function generateMetadata(): Metadata {
  const doc = getToolDoc(SLUG);
  if (!doc) return {};

  return { title: doc.title, description: doc.description };
}

export default function SmsLengthPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main>
      <section className="bg-linear-to-b from-blue-100 via-blue-50 to-white pt-32 pb-16">
        <div className="flex flex-col items-center justify-center">
          <FlexColumn className="items-center gap-4 text-center">
            <Text
              as="h1"
              variant="displaySmall"
              weight="semibold"
              className="max-w-3xl text-slate-900"
            >
              {doc.title}
            </Text>
            <Text variant="paragraphLarge" className="max-w-2xl text-slate-600">
              {doc.description}
            </Text>
          </FlexColumn>

          {/* Calculator, price panel, and handset previews share one state. */}
          <div className="mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SmsLengthToolClient />
          </div>
        </div>
      </section>

      <Container className="max-w-7xl! py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
          <article>
            <MdxContent components={mdxComponents} />
            <FeedbackWidget docSlug={SLUG} docTitle={doc.title} />
          </article>
          <aside className="hidden lg:block">
            <TableOfContents toc={doc.toc} title={doc.tocTitle} />
          </aside>
        </div>
      </Container>
    </main>
  );
}
