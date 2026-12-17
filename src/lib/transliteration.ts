import { createEngine } from "sahajlipi";

// First spelling is the default; the rest are alternatives.
const entries: Record<string, string[]> = {
  cha: ["छ", "च"],
  timi: ["तिमी"],
  tapai: ["तपाईं"],
  tapailai: ["तपाईंलाई"],
  kathmandu: ["काठमाडौं"],
};

const engine = createEngine({ entries });

// Casual typing uses "x" for छ (xu, xaina). Links and emails are left alone.
function normalize(text: string): string {
  return text.replace(/\S+/g, (token) =>
    /[@/]|\w\.\w/.test(token) ? token : token.replace(/x/gi, "chh"),
  );
}

/** Whole text, offline. */
export function transliterate(text: string): string {
  if (!text) return "";
  return engine.convertText(normalize(text));
}

/** Single word, offline. */
export function transliterateWord(word: string) {
  const input = normalize(word.trim());
  if (!input) {
    return { text: "", candidates: [], ambiguous: false };
  }
  return engine.convertWord(input);
}

/**
 * Single word suggestions: your dictionary first, then Google Input Tools
 * (unofficial endpoint), then SahajLipi if the request fails.
 */
export async function suggestWord(word: string): Promise<string[]> {
  const input = normalize(word.trim());
  if (!input) return [];

  const local = [...engine.convertWord(input).candidates];
  if (Object.prototype.hasOwnProperty.call(entries, input)) return local;

  try {
    const url =
      "https://inputtools.google.com/request?itc=ne-t-i0-und&num=5&text=" +
      encodeURIComponent(input);
    const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return local;

    const data = await res.json();
    const remote = data?.[0] === "SUCCESS" ? data[1]?.[0]?.[1] : undefined;

    return Array.isArray(remote) && remote.length ? remote : local;
  } catch {
    // Offline, timed out or blocked.
    return local;
  }
}
