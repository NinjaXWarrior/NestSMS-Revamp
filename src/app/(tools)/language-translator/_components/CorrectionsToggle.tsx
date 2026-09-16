"use client";

import Image from "next/image";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

interface CorrectionsToggleProps {
  correctionsOnly: boolean;
  onToggle: () => void;
}

export function CorrectionsToggle({ correctionsOnly, onToggle }: CorrectionsToggleProps) {
  return (
    <div className="hidden items-center gap-3 rounded-sm border border-gray-200 p-1 px-2 sm:flex">
      <Image
        src="/images/shared/icons/correction.svg"
        height={12}
        width={12}
        alt="Correction icon"
        className="mt-1 size-5"
      />

      <Text variant="labelMedium" className="hidden text-slate-600 sm:inline">
        Corrections only
      </Text>

      <button
        type="button"
        role="switch"
        aria-checked={correctionsOnly}
        onClick={onToggle}
        className={cn(
          "relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none",
          correctionsOnly ? "bg-primary" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 rounded-full bg-white transition-transform",
            correctionsOnly ? "translate-x-4" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}
