import { useCallback, useRef, useState } from "react";
import { API_KEY, API_URL } from "../constants";
import type { TranslationResponse } from "../types";

interface TranslateParams {
  text: string;
  sourceLang: string;
  targetLang: string;
  correctionsOnly: boolean;
}

export function useTranslation() {
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const translateText = useCallback(
    async ({ text, sourceLang, targetLang, correctionsOnly }: TranslateParams) => {
      const trimmed = text.trim();
      if (!trimmed) return "";

      // Cancel any in-flight request so a stale response can never
      // overwrite a newer one — this was the source of the looping /
      // reverting-text bug.
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsTranslating(true);
      setError(null);

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
          },
          body: JSON.stringify({ text: trimmed, sourceLang, targetLang, correctionsOnly }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Translation failed: ${response.statusText}`);
        }

        const data: TranslationResponse = await response.json();
        return data.translatedText;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return null; // superseded by a newer request — not a real error
        }
        console.error("Translation error:", err);
        setError(err instanceof Error ? err.message : "Translation failed");
        return null;
      } finally {
        // Only clear loading state if this request is still the latest.
        if (abortControllerRef.current === controller) {
          setIsTranslating(false);
        }
      }
    },
    [],
  );

  return { translateText, isTranslating, error };
}
