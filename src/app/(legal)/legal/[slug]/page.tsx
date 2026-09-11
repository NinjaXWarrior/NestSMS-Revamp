import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@iconify/react";
import { DocsBreadcrumbs } from "@/app/(docs)/docs/_components";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import { mdxComponents } from "@/components/docs/MdxComponents";
import TableOfContents from "@/components/docs/TableOfContents";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { getAllLegalSlugs, getLegalDoc } from "@/lib/source";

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

  return (
    <main>
      <div className="absolute top-0 right-0 left-0 h-[80vh] bg-linear-to-b from-[#AACEFF] via-[#AACEFF]/20 lg:m-2 lg:rounded-t-2xl" />
      <Navbar />

      <Container className="relative z-20 max-w-6xl! pt-24 pb-12 lg:pt-32">
        <DocsBreadcrumbs
          items={[{ name: "Home", url: "/" }, { name: "Legal" }, { name: doc.title }]}
        />

        <FlexColumn className="mb-8 gap-1">
          <Text as="h1" variant="heading2" weight="semibold" className="mt-2 text-slate-900">
            {doc.title}
          </Text>
        </FlexColumn>

        <div className="mx-auto grid w-full grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="legal-article lg:col-span-8">
            {/* Mobile TOC Popover */}
            {doc.toc.length > 0 && (
              <div className="mb-8 lg:hidden">
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        className="flex w-full items-center justify-between border-0! bg-white text-slate-700 ring-gray-300 outline-1"
                      >
                        On this page
                        <Icon
                          icon="akar-icons:chevron-down"
                          className="ml-2 size-4 transition-transform duration-300 group-data-popup-open:rotate-180"
                        />
                      </Button>
                    }
                  />
                  <PopoverContent align="center" className="max-h-[60vh] overflow-y-auto px-4 py-3">
                    <nav aria-label="On this page mobile">
                      <Text variant="labelMedium" weight="semibold" className="mb-3 text-slate-900">
                        On this page
                      </Text>
                      <div className="flex flex-col gap-1">
                        {doc.toc.map((item) => (
                          <a
                            key={item.url}
                            href={item.url}
                            className={`py-1.5 text-sm text-slate-500 transition-colors hover:text-slate-900 ${
                              item.depth > 2 ? "pl-1" : "pl-1"
                            }`}
                          >
                            {item.title}
                          </a>
                        ))}
                      </div>
                    </nav>
                  </PopoverContent>
                </Popover>
              </div>
            )}
            <MdxContent components={mdxComponents} />
          </article>

          <aside className="hidden lg:col-span-4 lg:block">
            <TableOfContents toc={doc.toc} title="On this page" />
          </aside>
        </div>
      </Container>

      <Footer />
    </main>
  );
}
