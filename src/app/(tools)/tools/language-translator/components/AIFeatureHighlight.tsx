import Image from "next/image";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";

export default function AIFeatureHighlight() {
  return (
    <div className="mx-auto mb-20 flex max-w-5xl flex-col items-center gap-8 md:flex-row md:gap-12">
      <div className="relative flex h-[180px] w-[300px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        {/* Note: Save the actual screenshot of the translation comparison to your public folder */}
        <Image
          src="/images/language-translator/ap-powered.avif"
          alt="AI Translation preview"
          fill
          className="object-cover opacity-80"
        />
      </div>
      <div className="flex flex-col gap-4">
        <Text
          as="h3"
          variant="heading3"
          weight="bold"
          className="font-medium text-slate-900 lg:text-[32px]"
        >
          Translate with precision, powered by AI
        </Text>
        <ul className="flex flex-col gap-3">
          <li className="flex items-center gap-2">
            <Icon
              name="lucide:check-circle-2"
              className="h-5 w-5 text-slate-700"
            />
            <Text variant="paragraphMedium" className="text-slate-700">
              Instant bi-directional translation between English and Nepali
            </Text>
          </li>
          <li className="flex items-center gap-2">
            <Icon
              name="lucide:check-circle-2"
              className="h-5 w-5 text-slate-700"
            />
            <Text variant="paragraphMedium" className="text-slate-700">
              Natural language phrasing optimized for clear messaging
            </Text>
          </li>
        </ul>
      </div>
    </div>
  );
}
