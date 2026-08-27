import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { CHARACTER_LEGEND } from "@/constants/sms-tools";
import { breakDownMessage, type CharacterKind } from "@/lib/sms/encoding";
import { cn } from "@/lib/utils";

/** Cell background per character class, keyed off the shared legend. */
const CELL_CLASS_BY_KIND = Object.fromEntries(
  CHARACTER_LEGEND.map(entry => [entry.kind, entry.className])
) as Record<CharacterKind, string>;

/**
 * Lays every character of the message out in its own cell, tinted by how the
 * carrier will treat it. Seeing a single yellow cell in a wall of blue is the
 * fastest way to understand why a message suddenly costs twice as much.
 */
export default function CharacterGrid({ message }: { message: string }) {
  const { characters } = breakDownMessage(message);

  const countByKind = characters.reduce<Record<string, number>>(
    (counts, item) => ({
      ...counts,
      [item.kind]: (counts[item.kind] ?? 0) + 1,
    }),
    {}
  );

  return (
    <FlexColumn className="gap-6">
      <Text
        as="h2"
        variant="heading4"
        weight="semibold"
        className="px-8 text-slate-900"
      >
        Detailed view
      </Text>

      <div className="mx-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
        {characters.length === 0 ? (
          <Text variant="paragraphSmall" className="text-slate-400">
            Your message breakdown will appear here as you type.
          </Text>
        ) : (
          <>
            {/* The grid spells the message out one cell at a time, which is
                unusable read aloud — the same text is already in the message
                box, so screen readers get the summary below instead. */}
            <Text variant="paragraphSmall" className="sr-only">
              {`${characters.length} characters: ` +
                CHARACTER_LEGEND.map(
                  entry => `${countByKind[entry.kind] ?? 0} ${entry.kind}`
                ).join(", ")}
            </Text>

            <div className="flex flex-wrap gap-2" aria-hidden="true">
              {characters.map((item, index) => {
                // A newline is a real GSM character, but drawing it as a cell
                // would hide the line break the sender actually typed.
                if (item.character === "\n") {
                  return <div key={index} className="basis-full" />;
                }

                // A space costs a character like any other, so it gets a cell;
                // ␣ marks it without looking like typed punctuation.
                const isSpace = item.character === " ";
                return (
                  <div
                    key={index}
                    className={cn(
                      "flex h-9 w-8 items-center justify-center rounded font-mono text-xs text-slate-800",
                      CELL_CLASS_BY_KIND[item.kind]
                    )}
                  >
                    {isSpace ? (
                      <span className="text-slate-400"> </span>
                    ) : (
                      item.character
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      <FlexRow className="mx-8 flex-wrap gap-x-10 gap-y-4">
        {CHARACTER_LEGEND.map(entry => (
          <FlexRow key={entry.kind} className="max-w-xs items-start gap-3">
            <div
              className={cn("mt-0.5 size-7 shrink-0 rounded", entry.className)}
            />
            <Text variant="paragraphSmall" className="text-slate-600">
              {entry.description}
            </Text>
          </FlexRow>
        ))}
      </FlexRow>
    </FlexColumn>
  );
}
