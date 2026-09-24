"use client";

import { useState } from "react";
import Icon from "@/components/common/icon";

interface CopyButtonProps {
  text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);

    setCopied(true);

    window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="absolute top-2 right-2 inline-flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors dark:text-gray-300"
      aria-label="Copy code"
    >
      {copied ? <Icon name="akar-icons:check" /> : <Icon name="lucide:copy" />}
    </button>
  );
}
