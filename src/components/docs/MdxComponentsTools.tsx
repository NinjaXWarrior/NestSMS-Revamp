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
    <div className="[&_li::marker]:text-primary my-4 rounded-xl bg-blue-50/70 p-4 text-slate-700 md:p-6 lg:my-8 [&_li]:pl-1 [&_li::marker]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-5">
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
        "my-4 rounded-xl px-4 py-4 text-slate-700 md:my-6 lg:my-6 lg:px-5",
        type === "warn" ? "border-amber-400 bg-amber-50" : "border-primary bg-gray-100",
      )}
    >
      {children}
    </aside>
  );
}

/** Lays out `<Card>`s two-up from tablet width. */
export function CardGrid({ children }: { children?: React.ReactNode }) {
  return <div className="my-4 grid gap-4 sm:grid-cols-2 lg:my-6">{children}</div>;
}
/** A bordered panel for one item in a `<CardGrid>`; its markdown heading keeps its TOC entry. */
export function Card({ children }: { children?: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-blue-50/70 p-5 [&_h3]:mt-0! [&_h3]:mb-1.5! [&_h3]:text-xl! [&_p]:my-0! [&_p]:text-base! [&_p]:leading-6!">
      {children}
    </div>
  );
}

/** A file-style window with a tab showing the filename, for before/after previews. */
function FileCard({
  name,
  label,
  children,
}: {
  name: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="min-w-0 flex-1 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
      <figcaption className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="font-mono text-sm font-medium text-slate-900">{name}</span>
        <span className="text-xs font-medium tracking-wide text-slate-500 uppercase">{label}</span>
      </figcaption>
      {children}
    </figure>
  );
}

/**
 * Before/after view of a VCF card and the CSV it becomes. The `FN` and `TEL`
 * lines are highlighted so the reader can see which fields map to which column.
 */
export function ConversionPreview({
  vcf,
  columns,
  rows,
}: {
  vcf: string;
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="my-6 flex flex-col items-stretch gap-3 md:flex-row md:items-center lg:my-8">
      <FileCard name="contact.vcf" label="Before">
        <pre className="overflow-x-auto px-4 py-4 font-mono text-sm leading-7">
          {vcf
            .trim()
            .split("\n")
            .map((line) => {
              const [key, ...rest] = line.split(":");
              const mapped = key === "FN" || key === "TEL";
              return (
                <div key={line} className={cn("-mx-2 rounded px-2", mapped && "bg-primary/8")}>
                  <span className={mapped ? "text-primary font-semibold" : "text-slate-500"}>
                    {key}
                  </span>
                  <span className="text-slate-400">:</span>
                  <span className="text-slate-800">{rest.join(":")}</span>
                </div>
              );
            })}
        </pre>
      </FileCard>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="text-primary size-6 shrink-0 rotate-90 self-center md:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>

      <FileCard name="contacts.csv" label="After">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th
                    key={c}
                    className="bg-primary/8 text-primary border-b border-slate-200 px-4 py-3 font-semibold"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.join()}>
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3 font-mono text-slate-800">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FileCard>
    </div>
  );
}

export const mdxComponentsTools: MDXComponents = {
  h2: ({ children, ...props }) => (
    <Text
      as="h2"
      variant="heading3"
      weight="semibold"
      className="mt-6 scroll-mt-28 border-none! pb-0! leading-snug! text-slate-900 first:mt-0 md:text-[26px]!"
      {...props}
    >
      {children}
    </Text>
  ),
  h3: ({ children, ...props }) => (
    <Text
      as="h3"
      variant="heading4"
      weight="semibold"
      className="mt-6 scroll-mt-28 text-slate-900 sm:mb-3 sm:text-2xl! md:mt-2"
      {...props}
    >
      {children}
    </Text>
  ),
  p: ({ children, ...props }) => (
    <Text variant="paragraphMedium" className="my-2 text-slate-600" {...props}>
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
    <Link href={href ?? "#"} className="hover:text-primary underline underline-offset-2" {...props}>
      {children}
    </Link>
  ),
  table: ({ children, ...props }) => (
    <div className="my-8 overflow-x-auto rounded border border-slate-200 dark:border-slate-800">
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
  ConversionPreview,
  CardGrid,
  Card,
};
