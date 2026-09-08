import { defineCollections, defineConfig, defineDocs } from "fumadocs-mdx/config";
import { z } from "zod";

/**
 * Long-form copy for the tool pages under `src/app/(tools)`.
 *
 * Each page's prose lives in `content/tools/<route>.mdx` so that marketing can
 * edit the writing without touching the React that renders the tool itself.
 * The frontmatter below is validated at build time — a missing `title` fails
 * the build rather than shipping an empty <h1>.
 */
export const toolDocs = defineCollections({
  type: "doc",
  dir: "content/tools",
  schema: z.object({
    /** Page <h1> and browser title. */
    title: z.string(),
    /** Sub-heading under the title, and the meta description. */
    description: z.string(),
    /** Heading shown above the table of contents rail. */
    tocTitle: z.string().default("On this page"),
  }),
});

/**
 * FAQ articles shown at `/faq` and `/faq/<slug>`.
 *
 * Each article lives in `content/faq/<category-folder>/<slug>.mdx`. The
 * folder is just for authors' organization — grouping on the listing page is
 * driven entirely by the `category` frontmatter field, so articles can move
 * between folders without changing what section they appear under.
 */
export const faq = defineCollections({
  type: "doc",
  dir: "content/faq",
  schema: z.object({
    /** The question itself — shown as the row on /faq and the <h1> on the detail page. */
    title: z.string(),
    /** Section heading it's grouped under on the /faq listing (e.g. "Sender IDs & NTA Compliance"). */
    category: z.string(),
    /** Sort position within its category. Lower first; ties fall back to file order. */
    order: z.number().default(0),
  }),
});

/**
 * The long-form documentation site at `/docs`.
 *
 * Ordering and grouping come from the `meta.json` files that sit beside the
 * MDX; page titles come from each file's frontmatter. `README.md` is a guide
 * for whoever edits this folder, not a page, so the glob only takes `.mdx`.
 */
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    files: ["**/*.mdx"],
  },
});

/**
 * Legal pages shown at `/legal` and `/legal/<slug>`.
 *
 * Each document lives in `content/legal/<slug>.mdx`. The sidebar on the legal
 * landing page links to every page; the `category` field groups them visually
 * and `order` controls sort position within each category.
 */
export const legal = defineCollections({
  type: "doc",
  dir: "content/legal",
  schema: z.object({
    /** Document title — shown in the sidebar and as the <h1>. */
    title: z.string(),
    /** Grouping category for the legal landing page sidebar. */
    category: z.string(),
    /** Sort position within its category. Lower first. */
    order: z.number().default(0),
  }),
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      // Restricts Shiki code highlighting to essential languages (drastically speeds up AST parsing)
      langs: ["ts", "tsx", "js", "jsx", "json", "bash", "css", "html", "yaml"],
      inline: "tailing-curly-colon",
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
