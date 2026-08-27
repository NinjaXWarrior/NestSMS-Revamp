import { createFromSource } from "fumadocs-core/search/server";
import { docsSource } from "@/lib/source";

/**
 * The search index for `/docs`, built from the same loader the pages render
 * from — so a page is searchable the moment its MDX lands in `content/docs`,
 * with no separate index step after the build.
 */
export const { GET } = createFromSource(docsSource);
