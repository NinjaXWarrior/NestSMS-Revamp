import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { MAX_CONCATENATED_SEGMENTS, SMS_LENGTH_PLACEHOLDER } from "@/constants/sms-tools";
import {
  GSM_MULTIPART_CAPACITY,
  GSM_SINGLE_CAPACITY,
  UCS2_MULTIPART_CAPACITY,
  UCS2_SINGLE_CAPACITY,
  type SmsAnalysis,
} from "@/lib/sms/encoding";
import { cn, TEXTAREA_SCROLL_CLASSES } from "@/lib/utils";

/** One "Label: value"pair in the strip under the message box. */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Text variant="paragraphXSmall" className="text-slate-600">
      {label}: <span className="font-semibold text-slate-900">{value}</span>
    </Text>
  );
}

interface MessageComposerProps {
  message: string;
  onMessageChange: (newMessage: string) => void;
  analysis: SmsAnalysis;
}

/**
 * The message box and its live readout.
 *
 * The two limits in the header are the numbers people actually plan copy
 * against: what fits before the message splits at all, and how many parts the
 * carrier will still reassemble.
 */
export default function MessageComposer({
  message,
  onMessageChange,
  analysis,
}: MessageComposerProps) {
  const isUnicode = analysis.encoding === "UCS-2";
  const singleLimit = isUnicode ? UCS2_SINGLE_CAPACITY : GSM_SINGLE_CAPACITY;
  // Past one part every segment pays the 7-unit reassembly header, so the
  // ceiling is six *multipart* segments, not six standalone ones.
  const totalCapacity =
    MAX_CONCATENATED_SEGMENTS * (isUnicode ? UCS2_MULTIPART_CAPACITY : GSM_MULTIPART_CAPACITY);

  return (
    <FlexColumn className="gap-4">
      <FlexRow className="flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Text
          as="label"
          htmlFor="sms-length-message"
          variant="labelLarge"
          weight="semibold"
          className="text-base! text-slate-900 uppercase"
        >
          Message
        </Text>

        <FlexRow className="flex-wrap items-center gap-x-4 gap-y-2">
          <Text variant="paragraphXSmall" className="text-[#1E2423]">
            Single segment limit: {singleLimit}
          </Text>
          <Text
            variant="paragraphXSmall"
            // weight="medium"
            className={cn(
              "rounded-full px-3 py-1",
              analysis.segments > MAX_CONCATENATED_SEGMENTS
                ? "bg-red-100 text-red-700"
                : "bg-[#F9F3E9] text-[#1E2423]",
            )}
          >
            Concatenated limit: {analysis.segments}/{MAX_CONCATENATED_SEGMENTS}
          </Text>
        </FlexRow>
      </FlexRow>

      <div className="focus-within:border-primary focus-within:ring-primary overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:ring-1">
        <textarea
          id="sms-length-message"
          value={message}
          onChange={(event) => onMessageChange(event.target.value)}
          placeholder={SMS_LENGTH_PLACEHOLDER}
          className={`min-h-40 w-full touch-pan-y resize-y lg:h-60 ${TEXTAREA_SCROLL_CLASSES} p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none`}
          style={{
            scrollbarWidth: "none",
          }}
        />

        <FlexRow className="flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-slate-200 bg-white px-4 py-3">
          <Stat label="Characters" value={`${analysis.usedUnits}/${totalCapacity}`} />
          <Stat label="Segment" value={String(analysis.segments)} />
          <Stat label="Spare Space" value={String(analysis.remainingUnits)} />
          <Stat label="Encoding" value={analysis.encoding} />
        </FlexRow>
      </div>

      {analysis.segments > MAX_CONCATENATED_SEGMENTS && (
        <Text variant="paragraphSmall" className="text-red-700">
          This message is longer than {MAX_CONCATENATED_SEGMENTS} segments. Handsets may drop the
          parts past the limit — trim the copy or split it into two sends.
        </Text>
      )}
    </FlexColumn>
  );
}
