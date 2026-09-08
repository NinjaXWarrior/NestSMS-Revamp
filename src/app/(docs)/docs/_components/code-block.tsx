"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useState } from "react";
import Icon from "@/components/common/icon";

interface CodeBlockProps extends HTMLAttributes<HTMLPreElement> {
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
  className,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const codeContent = typeof children === "string" ? children : extractTextContent(children);

  async function copyCode() {
    await navigator.clipboard.writeText(codeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="not-prose relative overflow-hidden rounded-lg border border-gray-200 bg-gray-50 pb-0 dark:border-gray-800 dark:bg-gray-800">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
          {filename && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{filename}</span>
          )}
          {!filename && language && (
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{language}</span>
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
        {...props}
        className={`!m-0 overflow-x-auto border-0 bg-transparent text-sm ${
          showLineNumbers ? "line-numbers" : ""
        } ${className || ""}`}
      >
        <code
          className={`block h-full rounded bg-transparent font-mono text-gray-900 dark:text-gray-100 ${
            language ? `language-${language}` : ""
          }`}
        >
          {children}
        </code>
      </pre>
      {!filename && !language && (
        <button
          className="absolute top-3 right-3 z-10 rounded-md border border-gray-200 bg-white p-2 text-gray-600 shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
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
    return extractTextContent((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function CopyIcon() {
  return <Icon name="lucide:copy" className="h-4 w-4" />;
}

function CheckIcon() {
  return <Icon name="lucide:check" className="h-4 w-4" />;
}
