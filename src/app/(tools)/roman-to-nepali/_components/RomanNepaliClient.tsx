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

// Spellings people often need to switch between.
const SWAPS = ["िी", "ुू", "ंँ", "ेै", "ोौ", "शषस", "बव", "तट", "दड", "नण"];

function variantsOf(word: string): string[] {
  const found = new Set([word]);
  for (const group of SWAPS) {
    for (let i = 0; i < word.length; i++) {
      if (!group.includes(word[i])) continue;
      for (const other of group) found.add(word.slice(0, i) + other + word.slice(i + 1));
    }
  }
  return [...found].slice(0, 7);
}

// Where a character sits inside the textarea, found with a hidden copy of it.
function positionOf(field: HTMLTextAreaElement, index: number) {
  const style = getComputedStyle(field);
  const mirror = document.createElement("div");
  for (const name of [
    "box-sizing",
    "width",
    "padding",
    "border",
    "font",
    "line-height",
    "letter-spacing",
  ]) {
    mirror.style.setProperty(name, style.getPropertyValue(name));
  }
  mirror.style.cssText +=
    ";position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:break-word";
  mirror.textContent = field.value.slice(0, index);
  const marker = mirror.appendChild(document.createElement("span"));
  marker.textContent = "\u200b";
  document.body.appendChild(mirror);
  const top = marker.offsetTop + marker.offsetHeight - field.scrollTop;
  const left = Math.max(0, Math.min(marker.offsetLeft, field.clientWidth - 170));
  mirror.remove();
  return { top, left };
}

type Menu = { start: number; end: number; options: string[]; top: number; left: number };

export default function RomanNepaliClient() {
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastRef = useRef<Converted | null>(null);
  const [text, setText] = useState("");
  const [menu, setMenu] = useState<Menu | null>(null);
  const romanRef = useRef(new Map<string, string>());

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Backspace at the end of a converted word brings back what was typed,
  // and stops the browser from deleting a Nepali letter.
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const onBeforeInput = (event: InputEvent) => {
      if (event.inputType !== "deleteContentBackward") return;
      const caret = field.selectionStart;
      if (caret !== field.selectionEnd) return;
      // Only at the end of a word, not in the middle of one.
      if (/^[^\s।.,?!]/.test(field.value.slice(caret))) return;

      const word = field.value.slice(0, caret).match(/[^\s।.,?!]+$/)?.[0];
      if (!word || !/[\u0900-\u097F]/.test(word)) return;
      const roman = romanRef.current.get(word);
      if (!roman) return;

      event.preventDefault();
      clearTimeout(timerRef.current);
      lastRef.current = null;
      const start = caret - word.length;
      field.setRangeText(roman, start, caret, "end");
      setText(field.value);

      // Offer the Nepali spellings under the restored English word.
      const options = new Set([word, ...variantsOf(word)]);
      transliterateWord(roman).candidates.forEach((c) => options.add(c));
      setMenu({
        start,
        end: start + roman.length,
        options: [...options, roman],
        ...positionOf(field, start),
      });
    };

    field.addEventListener("beforeinput", onBeforeInput);
    return () => field.removeEventListener("beforeinput", onBeforeInput);
  }, []);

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
    romanRef.current.set(nepali, roman);
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    clearTimeout(timerRef.current);
    const field = event.target;
    let caret = field.selectionStart;
    const deleting = (event.nativeEvent as InputEvent).inputType?.startsWith("delete");
    const last = lastRef.current;
    lastRef.current = null;
    setMenu(null);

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
      }
    }

    setText(field.value);
    if (deleting) openMenu();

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
    setMenu(null);

    const field = event.currentTarget;
    field.setRangeText(transliterate(pasted), field.selectionStart, field.selectionEnd, "end");
    setText(field.value);
  };

  // Show other spellings for the word at the cursor.
  const openMenu = () => {
    const field = fieldRef.current;
    if (!field || field.selectionStart !== field.selectionEnd) return setMenu(null);

    const caret = field.selectionStart;
    const before = field.value.slice(0, caret).match(/[^\s।.,?!]*$/)![0];
    const after = field.value.slice(caret).match(/^[^\s।.,?!]*/)![0];
    const word = before + after;
    if (!/[\u0900-\u097F]/.test(word)) return setMenu(null);

    const start = caret - before.length;
    const roman = romanRef.current.get(word);
    const options = new Set(variantsOf(word));
    if (roman) {
      transliterateWord(roman).candidates.forEach((c) => options.add(c));
      options.add(roman);
    }
    setMenu({
      start,
      end: start + word.length,
      options: [...options],
      ...positionOf(field, start),
    });
  };

  const chooseOption = (option: string) => {
    const field = fieldRef.current;
    if (!field || !menu) return;

    clearTimeout(timerRef.current);
    const roman = romanRef.current.get(field.value.slice(menu.start, menu.end));
    if (roman) romanRef.current.set(option, roman);
    // The word being replaced may be the restored English itself.
    const typed = field.value.slice(menu.start, menu.end);
    if (option !== typed && /^[A-Za-z]/.test(typed)) romanRef.current.set(option, typed);
    field.setRangeText(option, menu.start, menu.end, "end");
    lastRef.current = null;
    setText(field.value);
    setMenu(null);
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
    setMenu(null);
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
    setMenu(null);
    fieldRef.current?.focus();
  };

  return (
    <div className="mx-auto max-w-6xl lg:mb-12">
      <p className="text-muted-foreground mb-3 px-1 text-right text-sm">
        {wordCount} words · {text.length} characters
      </p>

      <div className="bg-card rounded-lg border lg:rounded-2xl">
        <div className="relative">
          <textarea
            ref={fieldRef}
            lang="ne"
            onChange={handleChange}
            onPaste={handlePaste}
            onClick={openMenu}
            onScroll={() => setMenu(null)}
            onKeyDown={(event) => event.key === "Escape" && setMenu(null)}
            onBlur={(event) => {
              setMenu(null);
              clearTimeout(timerRef.current);
              convertAt(event.target.selectionStart);
            }}
            aria-label="Nepali text"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="jay nepal"
            className="min-h-80 w-full resize-y border-none bg-transparent p-5 text-xl leading-relaxed shadow-none ring-0 outline-none focus:border-none! focus:ring-0! focus:outline-none! focus-visible:outline-none"
          />

          {menu && (
            <ul
              className="bg-card absolute z-20 w-40 rounded-md border py-1 shadow-lg"
              style={{ top: menu.top, left: menu.left }}
            >
              {menu.options.map((option) => (
                <li key={option}>
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseOption(option)}
                    className="hover:bg-primary hover:text-primary-foreground w-full px-3 py-1 text-left text-lg"
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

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
