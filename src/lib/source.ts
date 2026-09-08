import { loader } from "fumadocs-core/source";
import { docs, faq, legal, toolDocs } from "../../.source/server";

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
 * FAQ articles under `/faq`.
 *
 * Like `toolDocs`, this is a flat collection with no `meta.json` — grouping
 * comes from the `category` frontmatter field, not folder structure, so
 * authors can nest files into subfolders purely for their own organization
 * without it affecting the site.
 *
 * Route segments can be nested (e.g. `content/faq/sender-ids/foo.mdx` ->
 * `/faq/sender-ids/foo`), so lookups take the full slug array joined back
 * into a path, mirroring how `info.path` is stored.
 */
export type FaqDoc = (typeof faq)[number];

export function getAllFaqs(): FaqDoc[] {
  return [...faq].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getFaqsByCategory(): Record<string, FaqDoc[]> {
  const grouped: Record<string, FaqDoc[]> = {};
  for (const doc of getAllFaqs()) {
    const category = doc.category;
    grouped[category] ??= [];
    grouped[category].push(doc);
  }
  return grouped;
}

/**
 * Returns undefined when no `.mdx` matches, so callers can `notFound()`.
 */
export function getFaqDoc(slugs: string[]) {
  const path = `${slugs.join("/")}.mdx`;
  return faq.find((doc) => doc.info.path === path);
}

export function getAllFaqSlugs(): { slug: string[] }[] {
  return faq.map((doc) => ({
    slug: doc.info.path.replace(/\.mdx$/, "").split("/"),
  }));
}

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

/* ─────────────────────────── Legal ─────────────────────────── */

/**
 * Legal documents under `/legal`.
 *
 * Same pattern as FAQ — flat collection, grouped by the `category` frontmatter
 * field. Route segments are simple file names (e.g. `terms-of-service.mdx` →
 * `/legal/terms-of-service`).
 */
export type LegalDoc = (typeof legal)[number];

export function getAllLegalDocs(): LegalDoc[] {
  return [...legal].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getLegalsByCategory(): Record<string, LegalDoc[]> {
  const grouped: Record<string, LegalDoc[]> = {};
  for (const doc of getAllLegalDocs()) {
    const category = doc.category;
    grouped[category] ??= [];
    grouped[category].push(doc);
  }
  return grouped;
}

export function getLegalDoc(slug: string) {
  return legal.find((doc) => doc.info.path === `${slug}.mdx`);
}

export function getAllLegalSlugs(): { slug: string }[] {
  return legal.map((doc) => ({
    slug: doc.info.path.replace(/\.mdx$/, ""),
  }));
}
