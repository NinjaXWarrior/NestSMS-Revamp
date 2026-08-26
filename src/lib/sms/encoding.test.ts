import { describe, expect, test } from "bun:test";
import {
  analyzeMessage,
  breakDownMessage,
  classifyCharacter,
} from "./encoding";

describe("classifyCharacter", () => {
  test("separates the three GSM-7 cases", () => {
    expect(classifyCharacter("a")).toBe("standard");
    expect(classifyCharacter("€")).toBe("extended");
    expect(classifyCharacter("न")).toBe("non-gsm");
  });
});

describe("analyzeMessage", () => {
  test("an empty message costs nothing", () => {
    const analysis = analyzeMessage("");
    expect(analysis.segments).toBe(0);
    expect(analysis.usedUnits).toBe(0);
    expect(analysis.encoding).toBe("GSM-7");
  });

  test("plain text stays GSM-7 and fills one segment to 160", () => {
    expect(analyzeMessage("a".repeat(160)).segments).toBe(1);
    expect(analyzeMessage("a".repeat(160)).remainingUnits).toBe(0);
  });

  test("character 161 drops the whole message to 153 per segment", () => {
    const analysis = analyzeMessage("a".repeat(161));
    expect(analysis.segments).toBe(2);
    expect(analysis.segmentCapacity).toBe(153);
  });

  test("one non-GSM character forces UCS-2 and its 70/67 limits", () => {
    const analysis = analyzeMessage("hello नमस्ते");
    expect(analysis.encoding).toBe("UCS-2");
    expect(analysis.segmentCapacity).toBe(70);
    expect(analyzeMessage("न".repeat(70)).segments).toBe(1);
    expect(analyzeMessage("न".repeat(71)).segments).toBe(2);
  });

  test("extension-table characters cost two septets but stay GSM-7", () => {
    expect(analyzeMessage("€").encoding).toBe("GSM-7");
    expect(analyzeMessage("€").usedUnits).toBe(2);
    expect(analyzeMessage("€".repeat(80)).segments).toBe(1);
  });

  test("an ESC pair is never split across a segment boundary", () => {
    // 76 euro signs fill 152 of 153 septets; the 77th cannot fit in the
    // 1 remaining unit, so it must open the next segment rather than straddle.
    const analysis = analyzeMessage("€".repeat(81));
    expect(analysis.segments).toBe(2);
    expect(analysis.usedUnits).toBe(162);
  });

  test("an emoji counts as one character but two UCS-2 units", () => {
    const analysis = analyzeMessage("😀");
    expect(analysis.characterCount).toBe(1);
    expect(analysis.usedUnits).toBe(2);
    expect(analyzeMessage("😀".repeat(35)).segments).toBe(1);
    expect(analyzeMessage("😀".repeat(36)).segments).toBe(2);
  });

  test("reports which characters forced UCS-2, de-duplicated", () => {
    expect(analyzeMessage("café éclair").nonGsmCharacters).toEqual([]);
    expect(analyzeMessage("hi 😀 there 😀").nonGsmCharacters).toEqual(["😀"]);
  });
});

describe("breakDownMessage", () => {
  test("marks a euro sign as a two-slot character while still GSM-7", () => {
    const { encoding, characters } = breakDownMessage("a€");
    expect(encoding).toBe("GSM-7");
    expect(characters.map(item => item.kind)).toEqual(["standard", "extended"]);
    expect(characters.map(item => item.units)).toEqual([1, 2]);
  });

  test("stops calling it a two-slot character once UCS-2 takes over", () => {
    // The Devanagari forces UCS-2, where the euro sign is one UTF-16 unit like
    // any other character — so it must no longer be shown as "extended".
    const { encoding, characters } = breakDownMessage("€न");
    expect(encoding).toBe("UCS-2");
    expect(characters.map(item => item.kind)).toEqual(["standard", "non-gsm"]);
    expect(characters.map(item => item.units)).toEqual([1, 1]);
  });

  test("keeps an emoji whole and charges it two units", () => {
    const { characters } = breakDownMessage("😀");
    expect(characters).toHaveLength(1);
    expect(characters[0]).toEqual({
      character: "😀",
      kind: "non-gsm",
      units: 2,
    });
  });

  test("per-character units always sum to the analysed total", () => {
    for (const message of ["hello", "a€b", "नमस्ते 😀", "[Brand Name]"]) {
      const total = breakDownMessage(message).characters.reduce(
        (sum, item) => sum + item.units,
        0
      );
      expect(total).toBe(analyzeMessage(message).usedUnits);
    }
  });
});
