import { describe, expect, test } from "bun:test";
import { contactsToCsv, parseVcf, vcfToCsv } from "./parse";

/** Two cards: one with a comma in the name and two numbers, one plain. */
const SAMPLE = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Shrestha\\, Sr.;Ram;;;",
  "FN:Ram Shrestha\\, Sr.",
  "TEL;TYPE=CELL:+9779801234567",
  "TEL;TYPE=WORK:+97714445556",
  "EMAIL;TYPE=INTERNET:ram@example.com",
  "END:VCARD",
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Gurung;Surendra;;;",
  "TEL:9807654321",
  "END:VCARD",
].join("\r\n");

describe("parseVcf", () => {
  test("reads every card in one file", () => {
    const contacts = parseVcf(SAMPLE);

    expect(contacts).toHaveLength(2);
    expect(contacts[0].name).toBe("Ram Shrestha, Sr.");
    expect(contacts[0].phones).toEqual(["+9779801234567", "+97714445556"]);
    expect(contacts[0].email).toBe("ram@example.com");
  });

  test("falls back to the structured N field when FN is missing", () => {
    expect(parseVcf(SAMPLE)[1].name).toBe("Surendra Gurung");
  });

  test("rejoins a folded line", () => {
    const folded = "BEGIN:VCARD\r\nFN:Ramesh\r\n  Bahadur\r\nTEL:9801111111\r\nEND:VCARD";

    expect(parseVcf(folded)[0].name).toBe("Ramesh Bahadur");
  });

  test("drops cards with no phone number", () => {
    const noPhone = "BEGIN:VCARD\r\nFN:No Number\r\nEND:VCARD";

    expect(parseVcf(noPhone)).toHaveLength(0);
  });
});

describe("contactsToCsv", () => {
  test("quotes a name containing a comma and emits one row per number", () => {
    const lines = contactsToCsv(parseVcf(SAMPLE)).split("\r\n");

    expect(lines[0]).toBe("Name,Phone,Email");
    expect(lines).toHaveLength(4);
    expect(lines[1]).toBe('"Ram Shrestha, Sr.",+9779801234567,ram@example.com');
    expect(lines[3]).toBe("Surendra Gurung,9807654321,");
  });
});

test("vcfToCsv reports how many contacts it found", () => {
  expect(vcfToCsv(SAMPLE).contactCount).toBe(2);
});
