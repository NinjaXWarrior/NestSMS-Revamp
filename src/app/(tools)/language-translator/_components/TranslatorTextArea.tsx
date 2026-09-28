"use client";

import { forwardRef } from "react";
import { MAX_CHAR_LIMIT } from "./constants";

interface TranslatorTextAreaProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  translatedText: string;
  isTranslating: boolean;
  error: string | null;
  placeholder?: string;
}

export const TranslatorTextArea = forwardRef<HTMLTextAreaElement, TranslatorTextAreaProps>(
  (
    {
      value,
      onChange,
      translatedText,
      isTranslating,
      error,
      placeholder = "Type or paste your text here to translate...",
    },
    ref,
  ) => {
    return (
      <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-t-lg bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:rounded-t-2xl">
        {/* Source */}
        <div className="relative flex min-h-45 flex-col p-6 sm:min-h-62.5 lg:min-h-80">
          <textarea
            ref={ref}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full flex-1 resize-none bg-transparent text-lg text-slate-800 caret-slate-800 placeholder:text-slate-400 focus:outline-none"
            maxLength={MAX_CHAR_LIMIT}
            spellCheck={false}
          />
        </div>

        {/* Translated output — read-only, never fed back into the source */}
        <div className="relative flex min-h-45 flex-col p-6 sm:min-h-62.5 lg:min-h-80">
          <div className="w-full flex-1 text-lg whitespace-pre-wrap text-slate-800">
            {translatedText}
          </div>

          {isTranslating && (
            <div className="absolute right-4 bottom-4 flex items-center gap-2 rounded-md bg-white/90 px-3 py-2 text-sm text-slate-600 shadow-sm">
              <div className="border-t-primary h-4 w-4 animate-spin rounded-full border-2 border-slate-300" />
              <span>Translating...</span>
            </div>
          )}

          {error && !isTranslating && (
            <div className="absolute right-4 bottom-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600 shadow-sm">
              {error}
            </div>
          )}
        </div>
      </div>
    );
  },
);

TranslatorTextArea.displayName = "TranslatorTextArea";
