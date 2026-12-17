"use client";

import { useRef, useState } from "react";
import { preetiToUnicode, unicodeToPreeti } from "@lacspace/preeti";

const SPECIALS = ["र्‍य", "ऋ", "ॠ", "ङ", "ञ", "ष", "ॐ", "ण", "।"];

// Put your Preeti font file at public/fonts/preeti.ttf
const FONT_CSS = `@font-face { font-family: "PreetiWeb"; src: url("/fonts/Preeti.TTF"); }
.preeti-box { font-family: "PreetiWeb", monospace; font-size: 1.5rem; }`;

type Props = { mode: "toUnicode" | "toPreeti" };

const box = "min-h-80 w-full resize-y bg-transparent p-5 text-lg leading-relaxed outline-none!";
const panel = "bg-card overflow-hidden rounded-lg border lg:rounded-2xl";
const bar = "flex items-center justify-between gap-3 border-b px-5 py-3";

export default function PreetiConverter({ mode }: Props) {
  const toUnicode = mode === "toUnicode";
  const [input, setInput] = useState("");
  const [keepEnglish, setKeepEnglish] = useState(false);
  const [copied, setCopied] = useState(false);

  const output = toUnicode ? preetiToUnicode(input, { keepEnglish }) : unicodeToPreeti(input);

  const inputRef = useRef<HTMLTextAreaElement>(null);

  const words = output.trim() ? output.trim().split(/\s+/).length : 0;
  const lines = output ? output.split("\n").length : 0;

  const insert = (char: string) => {
    const field = inputRef.current;
    if (!field) return;
    const value = toUnicode ? unicodeToPreeti(char) : char;
    field.setRangeText(value, field.selectionStart, field.selectionEnd, "end");
    setInput(field.value);
    field.focus();
  };

  const handleCopy = async () => {
    try {
      const visible = toUnicode ? output : preetiToUnicode(output);
      await navigator.clipboard.writeText(visible);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <style>{FONT_CSS}</style>
      {toUnicode && (
        <label className="mb-3 flex items-center justify-end gap-2 text-sm">
          <input
            type="checkbox"
            checked={keepEnglish}
            onChange={(e) => setKeepEnglish(e.target.checked)}
          />
          Keep English words
        </label>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <section className={panel}>
          <div className={bar}>
            <h2 className="font-semibold">{toUnicode ? "Preeti" : "Unicode"}</h2>
            <button
              type="button"
              onClick={() => setInput("")}
              className="text-muted-foreground text-sm"
            >
              Clear
            </button>
          </div>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label={toUnicode ? "Preeti text" : "Nepali Unicode text"}
            placeholder={toUnicode ? "" : "नेपाल"}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className={toUnicode ? `${box} preeti-box` : box}
          />
        </section>

        <section className={panel}>
          <div className={bar}>
            <h2 className="font-semibold">{toUnicode ? "Unicode" : "Preeti"}</h2>
            <span className="text-muted-foreground ml-auto text-xs">
              {words} words · {output.length} characters · {lines} lines
            </span>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className="bg-primary text-primary-foreground rounded-md px-3 py-1.5 text-sm disabled:opacity-50"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea
            value={output}
            readOnly
            aria-label="Converted text"
            className={toUnicode ? box : `${box} preeti-box`}
          />
        </section>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm">Special characters</span>
        {SPECIALS.map((char) => (
          <button
            key={char}
            type="button"
            onClick={() => insert(char)}
            className="size-11 rounded-md border text-lg"
          >
            {char}
          </button>
        ))}
      </div>
    </div>
  );
}
