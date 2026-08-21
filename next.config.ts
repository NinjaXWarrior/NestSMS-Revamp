import type { NextConfig } from "next";
import nextra from "nextra";

const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: false,
  },
});

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  experimental: {
    optimizePackageImports: ["nextra", "nextra-theme-docs"],
  },

  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

export default withNextra(nextConfig);
