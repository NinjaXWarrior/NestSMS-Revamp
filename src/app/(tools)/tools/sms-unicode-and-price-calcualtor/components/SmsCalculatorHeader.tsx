// app/sms-calculator/SmsCalculatorHeader.tsx
import { Text } from "@/components/common/layout";

export default function SmsCalculatorHeader() {
  return (
    <div className="mb-8 text-center">
      <Text
        as="h1"
        variant="displaySmall"
        weight="bold"
        className="mb-4 text-slate-900"
      >
        SMS Unicode Checker & Character Analyzer
      </Text>
      <Text variant="paragraphMedium" className="text-slate-600">
        Check GSM vs Unicode encoding, detect emojis and non-GSM symbols, view
        multi-part message splits, and test your SMS copy in real time.
      </Text>
    </div>
  );
}
