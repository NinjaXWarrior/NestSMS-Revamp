"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Icon from "@/components/common/icon";

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({
  children,
  language,
  filename,
  showLineNumbers = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const codeContent =
    typeof children === "string" ? children : extractTextContent(children);

  async function copyCode() {
    await navigator.clipboard.writeText(codeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="not-prose overflow-hidden rounded-lg border-gray-200 dark:border-gray-800">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
          {filename && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {filename}
            </span>
          )}
          {!filename && language && (
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {language}
            </span>
          )}
          <button
            className="rounded-md p-1.5 text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            onClick={copyCode}
            aria-label="Copy code"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      )}
      <pre
        className={`overflow-x-auto bg-gray-50 p-4 text-sm dark:bg-gray-900 ${
          showLineNumbers ? "line-numbers" : ""
        }`}
      >
        <code
          className={`font-mono text-gray-900 dark:text-gray-100 ${
            language ? `language-${language}` : ""
          }`}
        >
          {children}
        </code>
      </pre>
      {!filename && !language && (
        <button
          className="absolute top-3 right-3 rounded-md bg-white p-2 text-gray-600 shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-900 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
          onClick={copyCode}
          aria-label="Copy code"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      )}
    </div>
  );
}

function extractTextContent(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractTextContent).join("");
  if (node && typeof node === "object" && "props" in node) {
    return extractTextContent(
      (node.props as { children?: ReactNode }).children
    );
  }
  return "";
}

function CopyIcon() {
  return <Icon name="clarity:copy-line" className="h-4 w-4" />;
}

function CheckIcon() {
  return <Icon name="clarity:check-line" className="h-4 w-4" />;
}
