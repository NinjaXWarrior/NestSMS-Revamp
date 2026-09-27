import { Flex, FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { SmsAnalysis } from "@/lib/sms/encoding";

/** One labelled number in the stats row. */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Flex className="flex-row items-center gap-1 text-[#1E2423]">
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

  return (
    <FlexColumn className="gap-4 border-t p-4">
      <FlexRow className="flex-wrap items-end justify-between gap-4 md:gap-x-8 md:gap-y-4">
        <Stat label="Characters" value={String(analysis.characterCount)} />
        <Stat label="Remaining" value={String(analysis.remainingUnits)} />
        <Stat label="Encoding" value={String(analysis.encoding)} />
        <Stat label="Segments" value={String(analysis.segments)} />
      </FlexRow>
    </FlexColumn>
  );
}
