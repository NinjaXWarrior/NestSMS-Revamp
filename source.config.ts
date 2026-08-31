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
