import type { MDXComponents } from "mdx/types";
import { mdxComponents } from "@/components/docs/MdxComponents";
import { CodeBlock } from "./code-block";

/**
 * The MDX vocabulary for `/docs`.
 *
 * The site-wide `mdxComponents` covers prose, lists, links, and tables; the
 * additions below are the elements only the docs use — fenced code blocks, the
 * page `<h1>`, and the occasional rule or quote.
 *
 * Headings carry the `id` that fumadocs' remark plugin already generated, so
 * they are left alone here: that id is what the table of contents links to.
 */
export const docsMdxComponents: MDXComponents = {
  ...mdxComponents,

  pre: ({ children, ...props }) => {
    const codeElement = children as { props?: { className?: string; children?: React.ReactNode } };
    const language = codeElement?.props?.className?.replace("language-", "");

    return (
      <CodeBlock language={language} {...props}>
        {codeElement?.props?.children || children}
      </CodeBlock>
    );
  },

  h1: ({ children, ...props }) => (
    <h1 {...props} className="font-bricolage! mb-2 text-3xl font-semibold text-slate-900 lg:mb-4">
      {children}
    </h1>
  ),

  h4: ({ children, ...props }) => (
    <h4 {...props} className="mt-4 mb-2 font-semibold text-slate-900">
      {children}
    </h4>
  ),

  blockquote: ({ children, ...props }) => (
    <blockquote {...props} className="border-primary my-6 border-l-4 pl-5 text-slate-600 italic">
      {children}
    </blockquote>
  ),

  hr: (props) => <hr {...props} className="my-12 border-slate-200" />,
};
