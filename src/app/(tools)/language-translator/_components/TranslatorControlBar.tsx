"use client";

import { Text } from "@/components/common/layout";
import { MAX_CHAR_LIMIT } from "./constants";
import { CorrectionsToggle } from "./CorrectionsToggle";
import { LanguageSelector } from "./LanguageSelector";

interface TranslatorControlBarProps {
  correctionsOnly: boolean;
  onToggleCorrections: () => void;
  sourceLang: string;
  targetLang: string;
  onSourceChange: (lang: string) => void;
  onTargetChange: (lang: string) => void;
  onSwapLanguages: () => void;
  charCount: number;
}

export function TranslatorControlBar({
  correctionsOnly,
  onToggleCorrections,
  sourceLang,
  targetLang,
  onSourceChange,
  onTargetChange,
  onSwapLanguages,
  charCount,
}: TranslatorControlBarProps) {
  return (
    <div className="mb-2 flex items-center justify-between rounded-lg border-b border-slate-100 bg-white p-4 py-2 sm:px-6 sm:py-4">
      <CorrectionsToggle correctionsOnly={correctionsOnly} onToggle={onToggleCorrections} />

      <div className="flex w-full items-center justify-between gap-4 sm:w-auto">
        <Text variant="labelSmall" className="text-slate-400">
          {charCount}/{MAX_CHAR_LIMIT}
        </Text>

        <LanguageSelector
          sourceLang={sourceLang}
          targetLang={targetLang}
          onSourceChange={onSourceChange}
          onTargetChange={onTargetChange}
          onSwap={onSwapLanguages}
        />
      </div>
    </div>
  );
}
