"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Redo2, Trash2, Undo2 } from "lucide-react";
import { transliterate } from "@/lib/transliteration";
import { useHistory } from "../../language-translator/_components/hooks";

const iconButton = "text-muted-foreground hover:text-foreground rounded-md p-2 disabled:opacity-40";

export default function RomanNepaliClient() {
  const [roman, setRoman] = useState("");
  const [copied, setCopied] = useState(false);
  const nepali = transliterate(roman);

  const { addToHistory, undo, redo, canUndo, canRedo, history, historyIndex } = useHistory();

  // Save a history step after the person stops typing.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (roman !== history[historyIndex]?.text) addToHistory(roman);
    }, 1000);
    return () => clearTimeout(timer);
  }, [roman, history, historyIndex, addToHistory]);

  const restore = (value: string | null) => {
    if (value !== null) setRoman(value);
  };

  const handleCopy = async () => {
    if (!nepali) return;
    await navigator.clipboard.writeText(nepali);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const wordCount = nepali.trim() ? nepali.trim().split(/\s+/).length : 0;

  return (
    <div className="mx-auto grid max-w-6xl gap-4 lg:mb-12 lg:grid-cols-2">
      <div className="bg-card flex flex-col rounded-lg border lg:rounded-2xl">
        <label
          htmlFor="roman-input"
          className="text-muted-foreground border-b px-5 py-3 text-sm font-medium"
        >
          Roman (English letters)
        </label>
        <textarea
          id="roman-input"
          value={roman}
          onChange={(event) => setRoman(event.target.value)}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="mero naam ram ho"
          className="min-h-80 w-full flex-1 resize-y border-none bg-transparent p-5 text-xl leading-relaxed shadow-none ring-0 outline-none focus:border-none! focus:ring-0! focus:outline-none! focus-visible:outline-none"
        />
        <div className="flex items-center gap-1 border-t px-3 py-2">
          <button
            type="button"
            aria-label="Undo"
            disabled={!canUndo}
            onClick={() => restore(undo())}
            className={iconButton}
          >
            <Undo2 size={18} />
          </button>
          <button
            type="button"
            aria-label="Redo"
            disabled={!canRedo}
            onClick={() => restore(redo())}
            className={iconButton}
          >
            <Redo2 size={18} />
          </button>
          <button
            type="button"
            aria-label="Clear"
            disabled={!roman}
            onClick={() => setRoman("")}
            className={iconButton}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="bg-card flex flex-col rounded-lg border lg:rounded-2xl">
        <div className="text-muted-foreground flex items-center justify-between border-b px-5 py-3 text-sm">
          <span id="nepali-output-label" className="font-medium">
            Nepali (Unicode)
          </span>
          <span>
            {wordCount} words · {nepali.length} characters
          </span>
        </div>
        <output
          lang="ne"
          aria-labelledby="nepali-output-label"
          aria-live="polite"
          className="min-h-80 flex-1 p-5 text-xl leading-relaxed break-words whitespace-pre-wrap"
        >
          {nepali || <span className="text-muted-foreground">मेरो नाम राम हो</span>}
        </output>
        <div className="flex items-center border-t px-3 py-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!nepali}
            className="bg-primary text-primary-foreground ml-auto flex items-center gap-2 rounded-md px-3 py-2 text-sm disabled:opacity-50"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
