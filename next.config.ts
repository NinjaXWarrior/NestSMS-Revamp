import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";
import nextra from "nextra";

const nextConfig: NextConfig = {
  reactCompiler: true,

  experimental: {
    optimizePackageImports: ["nextra", "nextra-theme-docs"],
  },

  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

// ponytail: both doc engines run side by side -- nextra serves /docs, fumadocs
// serves the tool-page MDX in content/tools. Drop the nextra wrapper once /docs
// is ported to fumadocs.
const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: false,
  },
});

const withMDX = createMDX();

export default withNextra(withMDX(nextConfig));
