"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TRANSLATION_DEBOUNCE_MS } from "./constants";
import { useHistory } from "./hooks/useHistory";
import { useTranslation } from "./hooks/useTranslation";
import { TranslatorActionBar } from "./TranslatorActionBar";
import { TranslatorControlBar } from "./TranslatorControlBar";
import { TranslatorTextArea } from "./TranslatorTextArea";

export default function TranslatorClient() {
  // State
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("english");
  const [targetLang, setTargetLang] = useState("nepali");
  const [correctionsOnly, setCorrectionsOnly] = useState(false);

  // Refs
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const translationTimerRef = useRef<NodeJS.Timeout | null>(null);
  const historyTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Custom hooks
  const { translateText, isTranslating, error } = useTranslation();
  const { addToHistory, undo, redo, canUndo, canRedo, history, historyIndex } = useHistory();

  // --------------------------------------------------
  // Translation effect - Call API after debounce
  // --------------------------------------------------
  useEffect(() => {
    // Clear any pending translation
    if (translationTimerRef.current) {
      clearTimeout(translationTimerRef.current);
    }

    // Don't translate empty or whitespace-only text
    const trimmedText = text.trim();
    if (!trimmedText) {
      // Schedule the state update asynchronously to avoid cascading renders
      translationTimerRef.current = setTimeout(() => {
        setTranslatedText("");
      }, 0);
      return;
    }

    translationTimerRef.current = setTimeout(async () => {
      const result = await translateText({
        text: trimmedText,
        sourceLang,
        targetLang,
        correctionsOnly,
      });
      if (result) {
        // Update translated text (not source text)
        setTranslatedText(result);
      }
    }, TRANSLATION_DEBOUNCE_MS);

    return () => {
      if (translationTimerRef.current) {
        clearTimeout(translationTimerRef.current);
      }
    };
  }, [text, sourceLang, targetLang, correctionsOnly, translateText]);

  // --------------------------------------------------
  // Auto-focus on mount
  // --------------------------------------------------
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  // --------------------------------------------------
  // Text change handler
  // --------------------------------------------------
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newText = e.target.value;
      setText(newText);

      // Clear any pending history addition
      if (historyTimerRef.current) {
        clearTimeout(historyTimerRef.current);
      }

      // Add to history only after user stops typing for a while
      historyTimerRef.current = setTimeout(() => {
        if (newText !== history[historyIndex]?.text) {
          addToHistory(newText);
        }
      }, 1500);
    },
    [history, historyIndex, addToHistory],
  );

  // --------------------------------------------------
  // Undo handler
  // --------------------------------------------------
  const handleUndo = useCallback(() => {
    const previousText = undo();
    if (previousText !== null) {
      setText(previousText);
    }
  }, [undo]);

  // --------------------------------------------------
  // Redo handler
  // --------------------------------------------------
  const handleRedo = useCallback(() => {
    const nextText = redo();
    if (nextText !== null) {
      setText(nextText);
    }
  }, [redo]);

  // --------------------------------------------------
  // Swap languages
  // --------------------------------------------------
  const handleSwapLanguages = useCallback(() => {
    const tempSource = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(tempSource);
  }, [sourceLang, targetLang]);

  // --------------------------------------------------
  // Copy handler
  // --------------------------------------------------
  const handleCopy = useCallback(async () => {
    if (!translatedText) return;

    try {
      await navigator.clipboard.writeText(translatedText);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }, [translatedText]);

  // --------------------------------------------------
  // Toggle corrections
  // --------------------------------------------------
  const toggleCorrections = useCallback(() => {
    setCorrectionsOnly((prev) => !prev);
  }, []);

  // --------------------------------------------------
  // Language change handlers
  // --------------------------------------------------
  const handleSourceChange = useCallback((lang: string) => {
    setSourceLang(lang);
  }, []);

  const handleTargetChange = useCallback((lang: string) => {
    setTargetLang(lang);
  }, []);

  return (
    <div className="mx-auto mb-16 max-w-5xl overflow-hidden">
      <TranslatorControlBar
        correctionsOnly={correctionsOnly}
        onToggleCorrections={toggleCorrections}
        sourceLang={sourceLang}
        targetLang={targetLang}
        onSourceChange={handleSourceChange}
        onTargetChange={handleTargetChange}
        onSwapLanguages={handleSwapLanguages}
        charCount={text.length}
      />

      <TranslatorTextArea
        ref={textareaRef}
        value={text}
        onChange={handleChange}
        translatedText={translatedText}
        isTranslating={isTranslating}
        error={error}
      />

      <TranslatorActionBar
        onUndo={handleUndo}
        onRedo={handleRedo}
        onCopy={handleCopy}
        canUndo={canUndo}
        canRedo={canRedo}
        canCopy={!!translatedText}
      />
    </div>
  );
}
