import * as React from "react";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

/**
 * Maps the HTML that MDX compiles to onto this project's design vocabulary, so
 * prose written in `content/` looks like the rest of the site without the
 * author needing to know a single class name.
 *
 * Headings keep the `id` that fumadocs' remark plugin generates — that id is
 * what the table of contents links to and what the scroll-spy watches, so it
 * must be forwarded rather than dropped.
 */

/**
 * A numbered walkthrough in a tinted panel. Written in MDX as an ordered list
 * wrapped in `<Steps>`; the counter is CSS so the markdown stays plain.
 */
export function Steps({ children }: { children?: React.ReactNode }) {
  return (
    <div className="[&_li::marker]:text-primary my-4 rounded-sm bg-blue-50 p-4 md:px-6 lg:my-3 [&_li]:pl-1 [&_li::marker]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-5">
      {children}
    </div>
  );
}

/** A highlighted aside for a caveat that costs money if missed. */
export function Callout({
  type = "info",
  children,
}: {
  type?: "info" | "warn";
  children?: React.ReactNode;
}) {
  return (
    <aside
      className={cn(
        "my-4 border-l-4 px-4 py-2 text-black md:my-3 lg:px-5",
        type === "warn"
          ? "border-amber-400 bg-amber-50"
          : "border-primary bg-primary/15 text-white!",
      )}
    >
      {children}
    </aside>
  );
}

export const mdxComponents: MDXComponents = {
  h2: ({ children, ...props }) => (
    <Text
      as="h2"
      variant="paragraphLarge"
      weight="semibold"
      className="mt-6 scroll-mt-28 border-none! pb-0! leading-snug! text-slate-900 first:mt-0 sm:mb-1!"
      {...props}
    >
      {children}
    </Text>
  ),
  h3: ({ children, ...props }) => (
    <Text
      as="h3"
      variant="paragraphMedium"
      weight="semibold"
      className="mt-1 scroll-mt-28 text-slate-900 md:mt-2"
      {...props}
    >
      {children}
    </Text>
  ),
  p: ({ children, ...props }) => (
    <Text
      variant="paragraphSmall"
      className="my-2 mb-3 text-gray-800 lg:leading-relaxed!"
      {...props}
    >
      {children}
    </Text>
  ),
  ul: ({ children, ...props }) => (
    <ul className="my-4 list-disc space-y-2 pl-2 text-slate-600 md:pl-3 lg:pl-5" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol className="my-4 list-decimal space-y-2 pl-2 text-slate-600 md:pl-3 lg:pl-5" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="leading-6" {...props}>
      {children}
    </li>
  ),
  strong: ({ children, ...props }) => (
    <strong className="font-semibold text-slate-900" {...props}>
      {children}
    </strong>
  ),
  code: ({ children, ...props }) => (
    <code
      className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800"
      {...props}
    >
      {children}
    </code>
  ),
  a: ({ href, children, ...props }) => (
    <Link
      href={href ?? "#"}
      className="text-blue-600 underline underline-offset-2 hover:text-blue-700"
      {...props}
    >
      {children}
    </Link>
  ),
  table: ({ children, ...props }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full border-collapse text-left" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="border-b border-slate-100 px-4 py-3 align-top text-sm text-slate-600 first:font-medium first:text-slate-900 dark:border-slate-800 dark:text-slate-300 first:dark:text-slate-100"
      {...props}
    >
      {children}
    </td>
  ),
  Steps,
  Callout,
};
