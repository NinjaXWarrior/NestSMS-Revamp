"use client";

import { Tabs } from "nextra/components";

interface CodeTabsProps {
  npm?: string;
  yarn?: string;
  pnpm?: string;
  bun?: string;
}

/**
 * Custom CodeTabs component that wraps Nextra's Tabs component
 * Specifically designed for package manager commands
 */
export function CodeTabs({ npm, yarn, pnpm, bun }: CodeTabsProps) {
  const items: string[] = [];
  const codeBlocks: Record<string, string> = {};

  if (npm) {
    items.push("npm");
    codeBlocks.npm = npm;
  }
  if (yarn) {
    items.push("yarn");
    codeBlocks.yarn = yarn;
  }
  if (pnpm) {
    items.push("pnpm");
    codeBlocks.pnpm = pnpm;
  }
  if (bun) {
    items.push("bun");
    codeBlocks.bun = bun;
  }

  return (
    <Tabs items={items.map((key) => key.toUpperCase())}>
      {items.map((key) => (
        <Tabs.Tab key={key}>
          <pre className="nx-bg-primary-700/5 nx-mb-4 nx-mt-6 nx-overflow-x-auto nx-rounded-xl nx-subpixel-antialiased dark:nx-bg-primary-300/10 nx-text-[.9em] contrast-more:nx-border contrast-more:nx-border-primary-900/20 contrast-more:dark:nx-border-primary-100/40 nx-py-4">
            <code className="nx-border-black nx-border-opacity-[0.04] nx-bg-opacity-[0.03] nx-bg-black nx-break-words nx-rounded-md nx-border nx-py-0.5 nx-px-[.25em] nx-text-[.9em] dark:nx-border-white/10 dark:nx-bg-white/10">
              {codeBlocks[key]}
            </code>
          </pre>
        </Tabs.Tab>
      ))}
    </Tabs>
  );
}
