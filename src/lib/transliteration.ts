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

// Everyday words people usually type loosely. Keys are lowercase.
const COMMON: Record<string, string> = {
  dhanyabad: "धन्यवाद",
  dhanyabaad: "धन्यवाद",
  dhanyawad: "धन्यवाद",
  dhanyawaad: "धन्यवाद",
  dhanyavad: "धन्यवाद",
  dhanyavaad: "धन्यवाद",
  namaskar: "नमस्कार",
  tapailai: "तपाईंलाई",
  tapai: "तपाईं",
};

const SENTENCE_START = /(^|[.?!।\n])\s*$/;

// Casual typing fixes: sentence-initial capitals, x for छ, ny for न्य, common words.
// Capitals in the middle of a sentence are kept, because Ta, Da and Sha are real keys.
function normalize(text: string): string {
  return text.replace(/\S+/g, (token, offset: number) => {
    if (/[@/]|\w\.\w/.test(token)) return token; // links and emails
    const startsSentence = SENTENCE_START.test(text.slice(0, offset));

    return token.replace(/[A-Za-z]+/g, (word, index: number) => {
      let w = word;
      if (startsSentence && index === 0 && /^[A-Z][a-z]*$/.test(w)) {
        w = w[0].toLowerCase() + w.slice(1);
      }
      return COMMON[w.toLowerCase()] ?? w.replace(/x/gi, "chh").replace(/ny/g, "n/y");
    });
  });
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
