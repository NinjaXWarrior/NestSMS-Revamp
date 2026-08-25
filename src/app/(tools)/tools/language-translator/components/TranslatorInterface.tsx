"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { useDebounce } from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";
import { translateTextWithGemini } from "@/services/translatorService";

export default function TranslatorInterface() {
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  // const [isTranslating, setIsTranslating] = useState(false);

  // Language Direction State
  const [sourceLang, setSourceLang] = useState("English (British)");
  const [targetLang, setTargetLang] = useState("Nepali");
  const [correctionsOnly, setCorrectionsOnly] = useState(false);

  // Debounce the source text by 800ms to avoid spamming the API
  const debouncedSourceText = useDebounce(sourceText, 800);

  // Trigger translation when debounced text or language direction changes
  useEffect(() => {
    async function handleTranslation() {
      if (!debouncedSourceText.trim()) {
        setTranslatedText("");
        return;
      }

      // setIsTranslating(true);
      try {
        const result = await translateTextWithGemini(
          debouncedSourceText,
          sourceLang,
          targetLang
        );
        setTranslatedText(result);
      } catch (error) {
        console.error(error);
        setTranslatedText("Translation failed.");
      } finally {
        // setIsTranslating(false);
      }
    }

    handleTranslation();
  }, [debouncedSourceText, sourceLang, targetLang]);

  // Handlers
  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleCopy = async () => {
    if (translatedText) {
      await navigator.clipboard.writeText(translatedText);
      // Optional: Trigger a toast notification here
    }
  };

  return (
    <div className="mx-auto mb-16 max-w-5xl overflow-hidden">
      {/* Top Control Bar */}
      <div className="mb-2 flex flex-wrap items-center justify-between rounded-2xl border-b border-slate-100 bg-white p-4 sm:px-6">
        {/* Left Controls */}
        <div className="flex items-center gap-3 rounded-sm border border-gray-200 p-1 px-2">
          <Image
            src={"/images/shared/icons/correction.svg"}
            height={12}
            width={12}
            alt="Correction icon"
            className="mt-1 size-5"
          />
          <Text variant="labelMedium" className="text-slate-600">
            Corrections only
          </Text>

          {/* Custom Toggle Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={correctionsOnly}
            onClick={() => setCorrectionsOnly(!correctionsOnly)}
            className={cn(
              "relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none",
              correctionsOnly ? "bg-blue-600" : "bg-slate-300"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                correctionsOnly ? "translate-x-4.5" : "translate-x-0.5"
              )}
            />
          </button>
        </div>

        {/* Right Controls (Char Count & Language Swap) */}
        <div className="mt-4 flex items-center gap-4 sm:mt-0">
          <Text variant="labelSmall" className="text-slate-400">
            {sourceText.length}/160
          </Text>
          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 ring-slate-200">
            <Text
              variant="labelMedium"
              weight="medium"
              className="text-slate-700"
            >
              {sourceLang}
            </Text>
            <button
              onClick={handleSwapLanguages}
              className="rounded p-1 transition-colors hover:bg-slate-100 focus:outline-none"
              aria-label="Swap languages"
            >
              <Icon
                name="lucide:arrow-right-left"
                className="h-4 w-4 text-slate-500"
              />
            </button>
            <Text
              variant="labelMedium"
              weight="medium"
              className="text-slate-700"
            >
              {targetLang}
            </Text>
          </div>
        </div>
      </div>

      {/* Text Areas (Split Pane) */}
      <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-t-2xl bg-white">
        {/* Input Box */}
        <div className="flex min-h-62.5 flex-col p-6 lg:min-h-80">
          <textarea
            value={sourceText}
            onChange={e => setSourceText(e.target.value)}
            placeholder="Type or paste your text here&#10;&#10;Enter text English or Nepali to translate instantly."
            className="w-full flex-1 resize-none bg-transparent text-lg text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-between rounded-b-2xl border-t border-slate-100 bg-white p-4 sm:px-6">
        <div className="flex items-center gap-2">
          <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
            <Icon name="lucide:undo" className="h-4 w-4" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
            <Icon name="lucide:redo" className="h-4 w-4" />
          </button>
        </div>
        <button
          onClick={handleCopy}
          disabled={!translatedText}
          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
          title="Copy translation"
        >
          <Icon name="lucide:copy" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
