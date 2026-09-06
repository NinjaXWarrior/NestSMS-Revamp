import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import TableOfContents from "@/components/docs/TableOfContents";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";
import { getToolDoc } from "@/lib/source";
import UnicodeToolClient from "./_components/UnicodeToolClient";

const SLUG = "unicode-length";

export function generateMetadata(): Metadata {
  const doc = getToolDoc(SLUG);
  if (!doc) return {};

  return { title: doc.title, description: doc.description };
}

export default function UnicodeLengthPage() {
  const doc = getToolDoc(SLUG);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main>
      <section className="bg-linear-to-b from-blue-100 via-blue-50 to-white pt-24 sm:pt-32 md:pb-16">
        <Container>
          <div className="flex flex-col items-center justify-center">
            <FlexColumn className="items-center gap-4 text-center">
              <Text as="h1" variant="displaySmall" weight="semibold" className="text-slate-900">
                {doc.title}
              </Text>
              <Text
                variant="paragraphLarge"
                className="max-w-2xl text-lg text-[#666666] md:text-xl"
              >
                {doc.description}
              </Text>
            </FlexColumn>

            {/* Combined client section containing both the tool and the grid */}
            <div className="mt-4 w-full max-w-7xl">
              <UnicodeToolClient />
            </div>
          </div>
        </Container>
      </section>

      <Container className="max-w-7xl! py-16">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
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
