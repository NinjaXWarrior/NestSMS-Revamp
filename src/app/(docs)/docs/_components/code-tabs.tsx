"use client";

import { useState } from "react";
import Icon from "@/components/common/icon";
import { CopyButton } from "./copy-button";

interface CodeTabsProps {
  npm?: string;
  yarn?: string;
  pnpm?: string;
  bun?: string;
}

export function CodeTabs({ npm, yarn, pnpm, bun }: CodeTabsProps) {
  const tabs: Array<{ key: string; label: string; code?: string }> = [];

  if (npm) tabs.push({ key: "npm", label: "npm", code: npm });
  if (yarn) tabs.push({ key: "yarn", label: "yarn", code: yarn });
  if (pnpm) tabs.push({ key: "pnpm", label: "pnpm", code: pnpm });
  if (bun) tabs.push({ key: "bun", label: "bun", code: bun });

  const [active, setActive] = useState(tabs[0]?.key || "npm");

  const currentCode = tabs.find((tab) => tab.key === active)?.code || "";

  async function copyCode() {
    await navigator.clipboard.writeText(currentCode);
  }

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
      {/* Tab Headers */}
      <div className="flex border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              active === tab.key
                ? "dark:bg-background text-primary border-primary dark:text-primary bg-white"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            }`}
            onClick={() => setActive(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code Content */}
      <div className="relative bg-gray-50 p-4 dark:bg-gray-900">
        <code className="block font-mono text-sm text-gray-900 dark:text-gray-100">
          {currentCode}
        </code>

        <CopyButton text={currentCode} />
      </div>
    </div>
  );
}
