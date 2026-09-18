import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBreadcrumbItems } from "fumadocs-core/breadcrumb";
import { DocsBreadcrumbs, docsMdxComponents } from "@/app/(docs)/docs/_components";
import TableOfContents from "@/components/docs/TableOfContents";
import { docsSource } from "@/lib/source";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ mdxPath?: string[] }> };

export function generateStaticParams() {
  return docsSource.generateParams("mdxPath");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { mdxPath } = await params;
  const page = docsSource.getPage(mdxPath);
  if (!page) return {};

  return { title: page.data.title, description: page.data.description };
}

export default async function DocsPage({ params }: PageProps) {
  const { mdxPath } = await params;
  const page = docsSource.getPage(mdxPath);

  if (!page) notFound();

  const MdxContent = page.data.body;
  const breadcrumbs = getBreadcrumbItems(page.url, docsSource.pageTree);
  const isApiReference = mdxPath?.join("/") === "api-reference";
  const hideAside = (page.data as { hideAside?: boolean }).hideAside ?? isApiReference;

  return (
    <div className="mx-auto max-w-6xl py-8 sm:px-6 sm:py-12 md:px-8 lg:py-6">
      <div
        className={cn("grid gap-6 lg:gap-12", !hideAside && "xl:grid-cols-[minmax(0,1fr)_250px]")}
      >
        <article className="docs-content min-w-0">
          <DocsBreadcrumbs items={breadcrumbs} />
          <MdxContent components={docsMdxComponents} />
        </article>
        {!hideAside && (
          <aside className="hidden xl:block">
            <TableOfContents toc={page.data.toc} title="On this page" />
          </aside>
        )}
      </div>
    </div>
  );
}
