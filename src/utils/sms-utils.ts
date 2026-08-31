// Standard GSM-7 Basic Character Set
const GSM_BASIC =
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà";

// GSM-7 Extension Set (These count as 2 characters in GSM encoding)
const GSM_EXT = "^{}\\[~]|€";

export type CharType = "gsm" | "gsm-ext" | "unicode";

export interface AnalyzedChar {
  char: string;
  type: CharType;
}

export interface SmsAnalysis {
  analyzed: AnalyzedChar[];
  isUnicode: boolean;
  charCount: number;
  segments: number;
}

export function analyzeSmsMessage(text: string): SmsAnalysis {
  // Use Array.from to correctly handle surrogate pairs (emojis) as single characters in the grid
  const chars = Array.from(text);

  const analyzed: AnalyzedChar[] = chars.map((char) => {
    if (GSM_BASIC.includes(char)) return { char, type: "gsm" };
    if (GSM_EXT.includes(char)) return { char, type: "gsm-ext" };
    return { char, type: "unicode" };
  });

  const isUnicode = analyzed.some((a) => a.type === "unicode");

  let charCount = 0;
  if (isUnicode) {
    // In UCS-2 (Unicode SMS), a standard character is 1 unit, but emojis/surrogates are 2 code units.
    // Standard JS string length correctly counts UTF-16 code units.
    charCount = text.length;
  } else {
    // In GSM, basic chars are 1, extensions are 2.
    analyzed.forEach((a) => {
      charCount += a.type === "gsm-ext" ? 2 : 1;
    });
  }

  let segments = 1;
  if (charCount > 0) {
    if (isUnicode) {
      segments = charCount > 70 ? Math.ceil(charCount / 67) : 1;
    } else {
      segments = charCount > 160 ? Math.ceil(charCount / 153) : 1;
    }
  }

  return {
    analyzed,
    isUnicode,
    charCount,
    segments,
  };
}
