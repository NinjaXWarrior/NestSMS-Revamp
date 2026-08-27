/**
 * GSM 03.38 encoding analysis for SMS messages.
 *
 * An SMS is billed in *segments*, and how many characters fit in a segment
 * depends entirely on which alphabet the whole message can be written in:
 *
 * - **GSM-7** — the 7-bit alphabet every carrier supports. 160 characters in a
 *   standalone message, but only 153 once a message splits, because each part
 *   spends 7 characters on a header saying how to reassemble it.
 * - **UCS-2** — UTF-16, used the moment a single character falls outside GSM-7
 *   (Devanagari, emoji, curly quotes). 70 characters standalone, 67 when split.
 *
 * One stray character therefore more than halves a message's capacity, which is
 * the whole reason this tool exists.
 */

/**
 * The GSM 03.38 basic alphabet. Every character here costs one septet.
 * ESC (0x1B) is deliberately absent: it is a control code that prefixes the
 * extension table below, never a character a user types.
 */
const GSM_BASIC_CHARACTERS = new Set(
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?" +
    "¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà"
);

/**
 * The GSM 03.38 extension table. These are still GSM-7 — they do not force
 * UCS-2 — but each costs *two* septets because it is transmitted as ESC plus
 * the character. A message of 160 euro signs is two segments, not one.
 */
const GSM_EXTENDED_CHARACTERS = new Set("\f^{}\\[~]|€");

/** Septets available in a standalone GSM-7 message. */
export const GSM_SINGLE_CAPACITY = 160;
/** Septets per part once a GSM-7 message splits (7 go to the UDH header). */
export const GSM_MULTIPART_CAPACITY = 153;
/** UTF-16 code units available in a standalone UCS-2 message. */
export const UCS2_SINGLE_CAPACITY = 70;
/** UTF-16 code units per part once a UCS-2 message splits. */
export const UCS2_MULTIPART_CAPACITY = 67;

export type SmsEncoding = "GSM-7" | "UCS-2";

/** How a single character behaves in the message's chosen encoding. */
export type CharacterKind =
  /** In the GSM-7 basic alphabet: costs one unit. */
  | "standard"
  /** In the GSM-7 extension table: still GSM-7, but costs two units. */
  | "extended"
  /** Outside GSM-7 entirely: forces the whole message to UCS-2. */
  | "non-gsm";

export interface SmsAnalysis {
  encoding: SmsEncoding;
  /** Billable units used: septets for GSM-7, UTF-16 code units for UCS-2. */
  usedUnits: number;
  /** Number of segments this message will be billed as. */
  segments: number;
  /** Units still free in the final segment. */
  remainingUnits: number;
  /** Capacity of one segment, given the encoding and whether it split. */
  segmentCapacity: number;
  /** What the user perceives as characters (astral symbols count once). */
  characterCount: number;
  /** Distinct characters that forced UCS-2, in first-seen order. */
  nonGsmCharacters: string[];
}

/** Classifies one character. Pass whole characters, not UTF-16 halves. */
export function classifyCharacter(character: string): CharacterKind {
  if (GSM_BASIC_CHARACTERS.has(character)) return "standard";
  if (GSM_EXTENDED_CHARACTERS.has(character)) return "extended";
  return "non-gsm";
}

/**
 * Splits into user-perceived characters. Iterating a string with `for...of`
 * walks code points, so an emoji built from a surrogate pair arrives whole
 * rather than as two broken halves.
 */
function toCharacters(message: string): string[] {
  return Array.from(message ?? "");
}

/**
 * Packs units into segments without ever splitting a character across a
 * boundary. This matters because both multi-unit cases are indivisible: an
 * ESC-prefixed GSM extension character, and a UCS-2 surrogate pair. When one
 * will not fit in the room left, the segment is closed early and the character
 * starts the next one — so the last few units of a segment can go unused.
 */
function packIntoSegments(
  unitCosts: number[],
  singleCapacity: number,
  multipartCapacity: number
): { segments: number; usedUnits: number; segmentCapacity: number } {
  const usedUnits = unitCosts.reduce((total, cost) => total + cost, 0);

  if (usedUnits === 0) {
    return { segments: 0, usedUnits: 0, segmentCapacity: singleCapacity };
  }
  if (usedUnits <= singleCapacity) {
    return { segments: 1, usedUnits, segmentCapacity: singleCapacity };
  }

  let segments = 1;
  let unitsInCurrentSegment = 0;

  for (const cost of unitCosts) {
    if (unitsInCurrentSegment + cost > multipartCapacity) {
      segments += 1;
      unitsInCurrentSegment = cost;
    } else {
      unitsInCurrentSegment += cost;
    }
  }

  return { segments, usedUnits, segmentCapacity: multipartCapacity };
}

export interface CharacterBreakdown {
  character: string;
  /**
   * How this character behaves *in this message's encoding*. A GSM extension
   * character is only `"extended"` while the message is still GSM-7 — once
   * something else has forced UCS-2 it costs one unit like anything else, so
   * calling it a two-slot character would be a lie.
   */
  kind: CharacterKind;
  /** Billable units this character costs. */
  units: number;
}

export interface MessageBreakdown {
  encoding: SmsEncoding;
  characters: CharacterBreakdown[];
}

/**
 * Splits a message into per-character costs under the encoding it actually
 * needs. Both {@link analyzeMessage} and the detailed-view grid read from this,
 * so the totals under the message box can never disagree with the colours.
 */
export function breakDownMessage(message: string): MessageBreakdown {
  const characters = toCharacters(message);
  const rawKinds = characters.map(classifyCharacter);
  const encoding: SmsEncoding = rawKinds.includes("non-gsm")
    ? "UCS-2"
    : "GSM-7";

  return {
    encoding,
    characters: characters.map((character, index) => {
      if (rawKinds[index] === "non-gsm") {
        // In UCS-2 the unit is a UTF-16 code unit, so an astral character
        // (most emoji) costs two.
        return { character, kind: "non-gsm", units: character.length };
      }
      // Only the GSM extension table costs two septets, and only while the
      // message is still being sent as GSM-7.
      const isExtended = encoding === "GSM-7" && rawKinds[index] === "extended";
      return {
        character,
        kind: isExtended ? "extended" : "standard",
        units: isExtended ? 2 : 1,
      };
    }),
  };
}

/** Analyses a message: which alphabet it needs, and what it will cost to send. */
export function analyzeMessage(message: string): SmsAnalysis {
  const { encoding, characters } = breakDownMessage(message);

  const nonGsmCharacters = [
    ...new Set(
      characters.filter(item => item.kind === "non-gsm").map(i => i.character)
    ),
  ];
  const unitCosts = characters.map(item => item.units);

  const { segments, usedUnits, segmentCapacity } = packIntoSegments(
    unitCosts,
    encoding === "UCS-2" ? UCS2_SINGLE_CAPACITY : GSM_SINGLE_CAPACITY,
    encoding === "UCS-2" ? UCS2_MULTIPART_CAPACITY : GSM_MULTIPART_CAPACITY
  );

  return {
    encoding,
    usedUnits,
    segments,
    remainingUnits: Math.max(0, segments * segmentCapacity - usedUnits),
    segmentCapacity,
    characterCount: characters.length,
    nonGsmCharacters,
  };
}
