import { Flex, FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { SmsAnalysis } from "@/lib/sms/encoding";

/** How many offending characters to name before switching to a count. */
const MAX_LISTED_NON_GSM_CHARACTERS = 8;

/** One labelled number in the stats row. */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Flex className="flex-row items-center gap-1 gap-2 text-[#1E2423]">
      <Text variant="labelMedium" className="">
        {label}
      </Text>
      {""}:
      <Text variant="labelMedium" className="">
        {value}
      </Text>
    </Flex>
  );
}

/**
 * The live readout under the message box.
 *
 * The encoding badge is the number that matters: amber means the message fell
 * to UCS-2 and every segment now holds 67 characters instead of 153.
 */
export default function EncodingStats({ analysis }: { analysis: SmsAnalysis }) {
  // const isUnicode = analysis.encoding === "UCS-2";

  // A Nepali message is non-GSM from end to end, so listing every offender
  // would print the whole alphabet. Naming a handful makes the point; the rest
  // become a count.
  const shownCharacters = analysis.nonGsmCharacters.slice(0, MAX_LISTED_NON_GSM_CHARACTERS);
  const hiddenCharacterCount = analysis.nonGsmCharacters.length - shownCharacters.length;

  return (
    <FlexColumn className="gap-4 border-t p-4">
      <FlexRow className="flex-wrap items-end justify-between gap-4 md:gap-x-8 md:gap-y-4">
        <Stat label="Characters" value={String(analysis.characterCount)} />
        <Stat label="Remaining" value={String(analysis.remainingUnits)} />
        <Stat label="Encoding" value={String(analysis.encoding)} />
        <Stat label="Segments" value={String(analysis.segments)} />
      </FlexRow>

      {analysis.nonGsmCharacters.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <Text variant="paragraphSmall" className="text-amber-900">
            These characters forced Unicode, cutting each segment to {analysis.segmentCapacity}
            {""}
            characters: <span className="font-mono font-semibold">{shownCharacters.join("")}</span>
            {hiddenCharacterCount > 0 && ` and ${hiddenCharacterCount} more`}
          </Text>
        </div>
      )}
    </FlexColumn>
  );
}
