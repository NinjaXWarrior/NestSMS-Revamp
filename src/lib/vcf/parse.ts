/**
 * vCard (.vcf) → CSV for bulk SMS uploads.
 *
 * Everything here runs in the browser: a contact file is somebody's address
 * book, so it is parsed in the tab and never uploaded anywhere.
 *
 * The parser is deliberately narrow. It reads the three fields a messaging
 * platform needs — name, phone numbers, email — and ignores photos, addresses,
 * and the rest of the vCard surface rather than pretending to round-trip them.
 */

export interface VcfContact {
  name: string;
  /** Every TEL on the card, in file order. */
  phones: string[];
  email: string;
}

/** Columns of the generated CSV, in order. */
const CSV_HEADERS = ["Name", "Phone", "Email"] as const;

/**
 * Joins vCard "folded" lines back together. A long value is wrapped by
 * inserting a line break followed by one space or tab, so that leading
 * whitespace is a continuation marker, not part of the value.
 */
function unfold(text: string): string {
  return text.replace(/\r\n[ \t]|\n[ \t]/g, "");
}

/** Reverses vCard value escaping (`\,` `\;` `\\` `\n`). */
function unescapeValue(value: string): string {
  return value.replace(/\\([,;\\nN])/g, (_match, char) =>
    char === "n" || char === "N" ? "\n" : char
  );
}

/** `TEL;TYPE=CELL:+977…` → `{ property: "TEL", value: "+977…" }`. */
function splitLine(line: string): { property: string; value: string } | null {
  const separator = line.indexOf(":");
  if (separator === -1) return null;

  // Parameters (`;TYPE=CELL`) and any group prefix (`item1.TEL`) are noise for
  // the three fields this tool exports.
  const property = line
    .slice(0, separator)
    .split(";")[0]
    .split(".")
    .pop()!
    .trim()
    .toUpperCase();

  return { property, value: line.slice(separator + 1).trim() };
}

/** `N:Doe;Jane;;;` → `Jane Doe`. */
function nameFromStructuredField(value: string): string {
  const [family = "", given = ""] = value.split(";").map(unescapeValue);
  return [given, family].filter(Boolean).join(" ").trim();
}

/** Reads every vCard in one `.vcf` file. A file may hold hundreds. */
export function parseVcf(text: string): VcfContact[] {
  const contacts: VcfContact[] = [];
  let current: VcfContact | null = null;
  // `N` is the fallback name, only used when the card has no display name.
  let structuredName = "";

  for (const rawLine of unfold(text).split(/\r\n|\r|\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const parsed = splitLine(line);
    if (!parsed) continue;
    const { property, value } = parsed;

    if (property === "BEGIN" && value.toUpperCase() === "VCARD") {
      current = { name: "", phones: [], email: "" };
      structuredName = "";
      continue;
    }
    if (!current) continue;

    if (property === "END" && value.toUpperCase() === "VCARD") {
      if (!current.name) current.name = structuredName;
      // A card with no phone number cannot be messaged, so it is not a row.
      if (current.phones.length > 0) contacts.push(current);
      current = null;
      continue;
    }

    if (property === "FN") current.name = unescapeValue(value);
    else if (property === "N") structuredName = nameFromStructuredField(value);
    else if (property === "TEL" && value) current.phones.push(value);
    else if (property === "EMAIL" && !current.email) current.email = value;
  }

  return contacts;
}

/** Wraps a field in quotes when it carries a comma, quote, or line break. */
function escapeCsvField(field: string): string {
  return /[",\n\r]/.test(field) ? `"${field.replace(/"/g, '""')}"` : field;
}

/**
 * One row per phone number, because that is the shape bulk SMS platforms
 * import: a contact with a mobile and a landline becomes two rows rather than
 * one row the uploader has to split by hand.
 */
export function contactsToCsv(contacts: VcfContact[]): string {
  const rows = contacts.flatMap(contact =>
    contact.phones.map(phone => [contact.name, phone, contact.email])
  );

  return [CSV_HEADERS, ...rows]
    .map(row => row.map(field => escapeCsvField(field ?? "")).join(","))
    .join("\r\n");
}

/** Convenience wrapper: the whole `.vcf` text in, CSV text out. */
export function vcfToCsv(text: string): {
  csv: string;
  contactCount: number;
} {
  const contacts = parseVcf(text);
  return { csv: contactsToCsv(contacts), contactCount: contacts.length };
}
