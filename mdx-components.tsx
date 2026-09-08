import type { MDXComponents } from "mdx/types";
import { Callout } from "./src/app/(docs)/docs/_components/callout";
import { CodeBlock } from "./src/app/(docs)/docs/_components/code-block";
import { CodeTabs } from "./src/app/(docs)/docs/_components/code-tabs";
import { CopyButton } from "./src/app/(docs)/docs/_components/copy-button";

/** Safely derive a slug id from MDX heading/paragraph children.
 *  Only produces an id when children is a plain string — React elements
 *  (arrays, objects) cannot be meaningfully slugified and would throw
 *  String(reactElement) → "[object Object]" during SSR. */
function toId(children: React.ReactNode): string | undefined {
  if (typeof children !== "string") return undefined;
  return children.toLowerCase().replace(/\s+/g, "-");
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Custom components
    Callout,
    CodeTabs,
    CodeBlock,
    CopyButton,

    // Override default HTML elements
    pre: ({ children, ...props }) => {
      // Extract code content and language
      const codeElement = children as { props?: { className?: string } };
      const language = codeElement?.props?.className?.replace("language-", "");

      return (
        <CodeBlock language={language} {...props}>
          {children}
        </CodeBlock>
      );
    },

    // Style other elements
    h1: ({ children, ...props }) => (
      <h1 id={toId(children)} {...props} className="text-2xl!">
        {children}
      </h1>
    ),

    h2: ({ children, ...props }) => (
      <h2 id={toId(children)} {...props} className="text-xl!">
        {children}
      </h2>
    ),

    h3: ({ children, ...props }) => (
      <h3 id={toId(children)} {...props} className="text-lg!">
        {children}
      </h3>
    ),

    p: ({ children, ...props }) => (
      <p {...props} className="text-base!">
        {children}
      </p>
    ),

    h4: ({ children, ...props }) => (
      <h4 id={toId(children)} {...props}>
        {children}
      </h4>
    ),

    a: ({ href, children, ...props }) => (
      <a href={href} {...props}>
        {children}
      </a>
    ),

    table: ({ children, ...props }) => (
      <div style={{ overflowX: "auto", marginBottom: "24px" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}

          {...props}
        >
          {children}
        </table>
      </div>
    ),

    th: ({ children, ...props }) => (
      <th
        style={{
          textAlign: "left",
          padding: "12px",
          borderBottom: "2px solid #e5e5e5",
          fontWeight: 600,
          backgroundColor: "#f8f9fa",
        }}
        {...props}
      >
        {children}
      </th>
    ),

    td: ({ children, ...props }) => (
      <td
        style={{
          padding: "12px",
          borderBottom: "1px solid #e5e5e5",
        }}
        {...props}
      >
        {children}
      </td>
    ),

    blockquote: ({ children, ...props }) => (
      <blockquote
        style={{
          margin: "24px 0",
          paddingLeft: "20px",
          borderLeft: "4px solid #0066ff",
          color: "#666",
          fontStyle: "italic",
        }}
        {...props}
      >
        {children}
      </blockquote>
    ),

    hr: (props) => (
      <hr
        style={{
          margin: "48px 0",
          border: "none",
          borderTop: "1px solid #e5e5e5",
        }}
        {...props}
      />
    ),

    ...components,
  };
}
