import { loader } from "fumadocs-core/source";
import { docs, toolDocs } from "../../.source/server";

/**
 * Looks up a tool page's compiled MDX by its route segment.
 *
 * `.source` is generated from `source.config.ts` by `fumadocs-mdx` (wired to
 * the `postinstall` script and to `next.config.ts`). It is build output and is
 * git-ignored — never edit it by hand.
 *
 * Returns `undefined` when no `.mdx` matches, so callers can `notFound()`.
 */
export function getToolDoc(slug: string) {
  return toolDocs.find((doc) => doc.info.path === `${slug}.mdx`);
}

export type ToolDoc = NonNullable<ReturnType<typeof getToolDoc>>;

/**
 * The `/docs` site: page tree, page lookup, and slugs.
 *
 * Order and grouping come from the `meta.json` files in `content/docs`; the
 * loader turns them plus the MDX frontmatter into `docsSource.pageTree`, which
 * the sidebar renders, and `docsSource.getPage(slug)`, which the route uses.
 */
export const docsSource = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});
