import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getBreadcrumbItems } from "fumadocs-core/breadcrumb";
import { DocsBreadcrumbs, docsMdxComponents } from "@/app/(docs)/docs/_components";
import TopGradient from "@/app/(marketing)/faq/_components/TopGradient";
import TableOfContents from "@/components/docs/TableOfContents";
import { docsSource } from "@/lib/source";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ mdxPath?: string[] }> };

export function generateStaticParams() {
  return docsSource.generateParams("mdxPath");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { mdxPath } = await params;
  const page = getDocsPage(mdxPath);
  if (!page) return {};

  return { title: page.data.title, description: page.data.description };
}

export default async function DocsPage({ params }: PageProps) {
  const { mdxPath } = await params;

  if (mdxPath?.join("/") === "frameworks/get-started") {
    redirect("/docs/frameworks");
  }

  const page = getDocsPage(mdxPath);

  if (!page) notFound();

  const MdxContent = page.data.body;
  const breadcrumbs = getBreadcrumbItems(page.url, docsSource.pageTree);
  const isApiReference = mdxPath?.join("/") === "frameworks";
  const hideAside = (page.data as { hideAside?: boolean }).hideAside ?? isApiReference;

  return (
    <div className="relative mx-auto py-4 sm:px-6 sm:py-12 md:px-8 lg:py-6">
      <div
        className={cn("grid gap-4 lg:gap-12", !hideAside && "xl:grid-cols-[minmax(0,1fr)_250px]")}
      >
        {hideAside && <TopGradient className="hidden lg:right-0 lg:block" />}
        <article className="docs-content relative z-35 min-w-0 sm:pb-6 lg:pb-20">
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

function getDocsPage(mdxPath?: string[]) {
  if (mdxPath?.join("/") === "frameworks") {
    return docsSource.getPage(["frameworks", "get-started"]);
  }

  return docsSource.getPage(mdxPath);
}
