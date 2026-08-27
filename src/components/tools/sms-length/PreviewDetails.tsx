import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import PhoneMockup from "@/components/home/how-it-works/PhoneMockup";

/**
 * The same message on both handset styles, because a line break that looks fine
 * on iOS can push the last word onto a fourth line on Android.
 */
export default function PreviewDetails({ message }: { message: string }) {
  return (
    <FlexColumn className="gap-6">
      <Text
        as="h2"
        variant="heading4"
        weight="semibold"
        className="text-slate-900"
      >
        Preview Details
      </Text>

      <FlexRow className="flex-wrap items-start justify-center gap-10 rounded-3xl bg-linear-to-b from-blue-100 via-blue-50 to-amber-50 px-6 py-10">
        <FlexColumn className="items-center gap-3">
          <PhoneMockup message={message} variant="ios" />
          <Text variant="labelMedium" className="text-slate-600">
            iPhone
          </Text>
        </FlexColumn>
        <FlexColumn className="items-center gap-3">
          <PhoneMockup message={message} variant="android" />
          <Text variant="labelMedium" className="text-slate-600">
            Android
          </Text>
        </FlexColumn>
      </FlexRow>
    </FlexColumn>
  );
}
