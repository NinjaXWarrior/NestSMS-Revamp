import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import { getAllFaqSlugs, getFaqDoc } from "@/lib/source";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export function generateStaticParams() {
  return getAllFaqSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getFaqDoc(slug);
  if (!doc) return {};
  return { title: doc.title };
}

export default async function FaqDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getFaqDoc(slug);
  if (!doc) notFound();

  const MdxContent = doc.body;

  return (
    <main className="bg-slate-50/50 pb-24">
      <Container className="max-w-3xl! pt-16">
        <Link
          href="/faq"
          className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to FAQ
        </Link>

        <FlexColumn className="gap-1">
          <Text variant="labelMedium" className="text-blue-600">
            {doc.category}
          </Text>
          <Text as="h1" variant="heading2" weight="semibold" className="mt-2 text-slate-900">
            {doc.title}
          </Text>
        </FlexColumn>

        <article className="mt-8 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <MdxContent components={mdxComponents} />
        </article>
      </Container>
    </main>
  );
}
