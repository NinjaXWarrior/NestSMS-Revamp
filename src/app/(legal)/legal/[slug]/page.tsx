import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { DocsBreadcrumbs } from "@/app/(docs)/docs/_components";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import { getAllLegalDocs, getAllLegalSlugs, getLegalDoc } from "@/lib/source";
import LegalSidebar from "../_components/LegalSidebar";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllLegalSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return {};
  return {
    title: `${doc.title} | Nest SMS`,
    description: `${doc.title} — Nest SMS legal document.`,
  };
}

export default async function LegalDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  const MdxContent = doc.body;

  // Build sidebar items from all legal docs
  const allDocs = getAllLegalDocs();
  const sidebarItems = allDocs.map((d) => ({
    title: d.title,
    href: `/legal/${d.info.path.replace(/\.mdx$/, "")}`,
  }));

  return (
    <main>
      <Navbar />

      <Container className="max-w-6xl! pt-24 pb-12 lg:pt-32">
        <DocsBreadcrumbs items={[]} />

        <FlexColumn className="gap-1">
          <Text as="h1" variant="heading2" weight="semibold" className="mt-2 text-slate-900">
            {doc.title}
          </Text>
        </FlexColumn>

        {/* Two-column layout: article + right sidebar */}
        <div className="flex flex-col-reverse justify-between gap-8 lg:flex-row lg:gap-12">
          <article className="legal-article max-w-2xl">
            <MdxContent components={mdxComponents} />
          </article>

          {/* Sticky right sidebar — visible only on xl+ screens */}
          <aside className="hidden h-fit shrink-0 lg:sticky! lg:top-24 lg:w-70 xl:block">
            <div className="sticky top-24">
              <LegalSidebar items={sidebarItems} />
            </div>
          </aside>
        </div>
      </Container>

      <Footer />
    </main>
  );
}
