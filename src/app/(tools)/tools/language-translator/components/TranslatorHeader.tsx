import { Text } from "@/components/common/layout";

export default function TranslatorHeader() {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <Text
        as="h1"
        variant="heading1"
        weight="bold"
        className="mb-4 text-slate-900"
      >
        English to Nepali SMS Converter & Character Counter
      </Text>
      <Text
        variant="paragraphMedium"
        weight="medium"
        className="text-slate-800"
      >
        Easily convert text between English and Nepali Devanagari script and
        monitor your exact character count in real time as you type.
      </Text>
    </div>
  );
}
