import { notFound } from "next/navigation";

async function getMDXModule(slug: string[]) {
  const mdxPath = slug.length === 0 ? "index" : slug.join("/");

  try {
    const mdxModule = await import(
      `../../../../../content/docs/${mdxPath}.mdx`
    );
    return mdxModule;
  } catch (error) {
    console.error(
      `Failed to load MDX file: content/docs/${mdxPath}.mdx`,
      error
    );
    return null;
  }
}

export async function generateStaticParams() {
  return [
    { mdxPath: [] }, // /docs
    { mdxPath: ["api-keys"] }, // /docs/api-keys
    { mdxPath: ["local-development"] },
    { mdxPath: ["migrating-api-keys"] },
    { mdxPath: ["frameworks", "nextjs"] },
    { mdxPath: ["frameworks", "react"] },
    { mdxPath: ["frameworks", "vue"] },
  ];
}

export default async function DocsPage({
  params,
}: {
  params: Promise<{ mdxPath?: string[] }>;
}) {
  const { mdxPath } = await params;
  const slug = mdxPath ?? [];

  const mdxModule = await getMDXModule(slug);

  if (!mdxModule) {
    notFound();
  }

  const { default: MDXContent, ...metadata } = mdxModule;

  return (
    <>
      <MDXContent {...metadata} />
    </>
  );
}
