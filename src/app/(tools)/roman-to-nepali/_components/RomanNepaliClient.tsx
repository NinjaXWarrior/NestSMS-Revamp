"use client";

import { useEffect, useRef, useState, type ChangeEvent, type ClipboardEvent } from "react";
import { Copy, Redo2, Trash2, Undo2 } from "lucide-react";
import { transliterate, transliterateWord } from "@/lib/transliteration";
import { useHistory } from "../../language-translator/_components/hooks";

const PAUSE_MS = 1200;

type Converted = { start: number; roman: string; nepali: string };

// Replace part of the text and leave a cursor, never a selection.
function replaceKeepingCaret(
  field: HTMLTextAreaElement,
  replacement: string,
  start: number,
  end: number,
) {
  const caret = field.selectionStart;
  field.setRangeText(replacement, start, end);
  const next = caret >= end ? caret + replacement.length - (end - start) : caret;
  field.setSelectionRange(next, next);
}

export default function RomanNepaliClient() {
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastRef = useRef<Converted | null>(null);
  const [text, setText] = useState("");
  const [candidates, setCandidates] = useState<readonly string[]>([]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Convert the word that ends at position `end`.
  const convertAt = (end: number) => {
    const field = fieldRef.current;
    if (!field) return;
    // Skip if the cursor is in the middle of a word.
    if (/\S/.test(field.value.charAt(end))) return;

    const roman = field.value.slice(0, end).match(/\S+$/)?.[0];
    if (!roman || !/[A-Za-z0-9|]/.test(roman)) return;

    const nepali = transliterate(roman);
    if (nepali === roman) return;

    const start = end - roman.length;
    replaceKeepingCaret(field, nepali, start, end);
    lastRef.current = { start, roman, nepali };
    setText(field.value);
    setCandidates(/^[A-Za-z]+$/.test(roman) ? transliterateWord(roman).candidates : []);
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    clearTimeout(timerRef.current);
    const field = event.target;
    let caret = field.selectionStart;
    const deleting = (event.nativeEvent as InputEvent).inputType?.startsWith("delete");
    const last = lastRef.current;
    lastRef.current = null;
    setCandidates([]);

    // Bring the English back if the person keeps editing the converted word.
    if (last) {
      const { start, roman, nepali } = last;
      const end = start + nepali.length;
      const current = field.value.slice(start, end);
      const restore = (replacement: string, to: number) => {
        field.setRangeText(replacement, start, to, "preserve");
        caret = start + replacement.length;
        field.setSelectionRange(caret, caret);
      };

      if (
        !deleting &&
        current === nepali &&
        caret === end + 1 &&
        /\S/.test(field.value.charAt(end))
      ) {
        restore(roman, end);
        caret += 1;
        field.setSelectionRange(caret, caret);
      } else if (deleting && caret === end && current === nepali) {
        restore(roman, end); // the space after the word was deleted
      } else if (
        deleting &&
        caret === end - 1 &&
        field.value.slice(start, caret) === nepali.slice(0, -1)
      ) {
        restore(roman.slice(0, -1), caret);
      }
    }

    setText(field.value);

    if (!deleting && /\s/.test(field.value.charAt(caret - 1))) {
      convertAt(caret - 1);
    } else {
      timerRef.current = setTimeout(() => convertAt(field.selectionStart), PAUSE_MS);
    }
  };

  // Convert everything that is pasted, not only the last word.
  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const pasted = event.clipboardData.getData("text/plain");
    if (!pasted) return;

    event.preventDefault();
    clearTimeout(timerRef.current);
    lastRef.current = null;
    setCandidates([]);

    const field = event.currentTarget;
    field.setRangeText(transliterate(pasted), field.selectionStart, field.selectionEnd, "end");
    setText(field.value);
  };

  const chooseCandidate = (candidate: string) => {
    const field = fieldRef.current;
    const last = lastRef.current;
    if (!field || !last) return;

    replaceKeepingCaret(field, candidate, last.start, last.start + last.nepali.length);
    lastRef.current = { ...last, nepali: candidate };
    setText(field.value);
    field.focus();
  };

  const { addToHistory, undo, redo, canUndo, canRedo, history, historyIndex } = useHistory();

  // Save a history step after the person stops typing.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (text !== history[historyIndex]?.text) addToHistory(text);
    }, 1500);
    return () => clearTimeout(timer);
  }, [text, history, historyIndex, addToHistory]);

  const restoreText = (value: string | null) => {
    if (value === null || !fieldRef.current) return;
    clearTimeout(timerRef.current);
    lastRef.current = null;
    fieldRef.current.value = value;
    setText(value);
    setCandidates([]);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    if (text) await navigator.clipboard.writeText(text);
  };

  const handleClear = () => {
    clearTimeout(timerRef.current);
    lastRef.current = null;
    if (fieldRef.current) fieldRef.current.value = "";
    setText("");
    setCandidates([]);
    fieldRef.current?.focus();
  };

  return (
    <div className="mx-auto max-w-6xl lg:mb-12">
      <p className="text-muted-foreground mb-3 px-1 text-right text-sm">
        {wordCount} words · {text.length} characters
      </p>

      <div className="bg-card rounded-lg border lg:rounded-2xl">
        <textarea
          ref={fieldRef}
          lang="ne"
          onChange={handleChange}
          onPaste={handlePaste}
          onBlur={(event) => {
            clearTimeout(timerRef.current);
            convertAt(event.target.selectionStart);
          }}
          aria-label="Nepali text"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="jay nepal"
          className="min-h-80 w-full resize-y bg-transparent p-5 text-xl leading-relaxed outline-none"
        />

        {candidates.length > 1 && (
          <div className="flex flex-wrap gap-2 px-5 pb-3">
            {candidates.map((candidate) => (
              <button
                key={candidate}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => chooseCandidate(candidate)}
                className="rounded-md border px-3 py-1 text-lg"
              >
                {candidate}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1 border-t px-3 py-2">
          <button
            type="button"
            aria-label="Undo"
            disabled={!canUndo}
            onClick={() => restoreText(undo())}
            className="text-muted-foreground hover:text-foreground rounded-md p-2 disabled:opacity-40"
          >
            <Undo2 size={18} />
          </button>
          <button
            type="button"
            aria-label="Redo"
            disabled={!canRedo}
            onClick={() => restoreText(redo())}
            className="text-muted-foreground hover:text-foreground rounded-md p-2 disabled:opacity-40"
          >
            <Redo2 size={18} />
          </button>
          <button
            type="button"
            aria-label="Clear"
            onClick={handleClear}
            className="text-muted-foreground hover:text-foreground rounded-md p-2 disabled:opacity-40"
          >
            <Trash2 size={18} />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text}
            className="bg-primary text-primary-foreground ml-auto flex items-center gap-2 rounded-md px-3 py-2 text-sm disabled:opacity-50"
          >
            <Copy size={16} />
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
