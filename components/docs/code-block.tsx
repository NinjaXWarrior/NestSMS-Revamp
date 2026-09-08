"use client";

import type { ReactNode } from "react";
import { Code } from "nextra/components";

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
}

/**
 * Custom CodeBlock component that wraps Nextra's Code component
 * Provides backward compatibility with our existing component API
 */
export function CodeBlock({
  children,
  language,
  filename,
  showLineNumbers = false,
}: CodeBlockProps) {
  return (
    <Code data-language={language} data-filename={filename} data-line-numbers={showLineNumbers}>
      {children}
    </Code>
  );
}
