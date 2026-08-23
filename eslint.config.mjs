import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // Custom Project Rules
  {
    rules: {
      "react/forbid-elements": [
        "error",
        {
          forbid: [
            {
              element: "svg",
              message:
                "Do not use inline <svg> markup. For interactive/themed icons, use the Icon component from `@/components/common/icon`. For static illustrations/logos, import the .svg file from `src/assets/` and render it with an <img> or <Image> tag.",
            },
          ],
        },
      ],
    },
  },

  // Must stay last: disables ESLint stylistic rules that would fight Prettier.
  prettierConfig,

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
    // Ignore generated Pagefind files:
    "public/_pagefind/**",
  ]),
]);

export default eslintConfig;
