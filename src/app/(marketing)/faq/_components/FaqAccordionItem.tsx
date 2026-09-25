"use client";

import { ChevronDown } from "lucide-react";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import FaqItemBody from "./FaqItemBody";

interface FaqAccordionItemProps {
  title: string;
  slug: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FaqAccordionItem({ title, slug, isOpen, onToggle }: FaqAccordionItemProps) {
  return (
    <div id={slug} className="scroll-mt-28 overflow-hidden">
      <button
        onClick={onToggle}
        className={cn(
          "group flex w-full justify-between rounded-sm px-2 py-2.5 text-left transition-colors hover:bg-blue-50 sm:px-5 sm:py-3.5",
          isOpen && "bg-blue-50",
        )}
      >
        <Text
          variant="paragraphMedium"
          className={cn(
            "pr-4 transition-colors",
            isOpen ? "text-primary font-medium" : "group-hover:text-primary text-slate-700",
          )}
        >
          {title}
        </Text>
        <ChevronDown
          className={cn(
            "mt-0.5 h-4 w-4 shrink-0 transition-all duration-200",
            isOpen ? "text-primary rotate-180" : "group-hover:text-primary text-slate-300",
          )}
        />
      </button>

      {isOpen && (
        <div className="animate-in fade-in slide-in-from-top-2 px-4 pt-2 pb-4 duration-200 sm:px-5">
          <div className="prose prose-slate max-w-none">
            <FaqItemBody slug={slug} />
          </div>
        </div>
      )}
    </div>
  );
}
