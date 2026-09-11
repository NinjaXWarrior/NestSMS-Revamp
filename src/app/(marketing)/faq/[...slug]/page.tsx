import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import { getAllFaqSlugs, getFaqDoc } from "@/lib/source";
import FaqScrollSpySidebar from "../_components/FaqScrollSpySidebar";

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
    <main className="relative pb-12">
      <div className="absolute top-0 right-0 left-0 z-10 h-[60vh] bg-linear-to-b from-[#AACEFF] via-[#AACEFF]/20 lg:m-2 lg:rounded-t-2xl" />
      <Container className="relative z-20 max-w-7xl! pt-24 lg:pt-32">
        <FlexColumn className="gap-1">
          <Text variant="labelMedium" className="text-primary">
            {doc.category}
          </Text>
          <Text as="h1" variant="heading2" weight="semibold" className="mt-2 text-slate-900">
            {doc.title}
          </Text>
        </FlexColumn>

        {/* Two-column layout: article + right scroll-spy sidebar */}
        <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_240px]">
          <article className="faq-article">
            <MdxContent components={mdxComponents} />
          </article>

          {/* Sticky right sidebar — visible only on xl+ screens */}
          <aside className="hidden xl:block">
            <div className="sticky top-24">
              <FaqScrollSpySidebar />
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
