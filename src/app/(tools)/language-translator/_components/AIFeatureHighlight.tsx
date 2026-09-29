import Image from "next/image";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";

export default function AIFeatureHighlight() {
  return (
    <div className="mx-auto mb-10 flex max-w-5xl flex-col gap-8 py-6 md:mb-10 md:gap-12 lg:mb-16 lg:flex-row lg:items-center lg:py-0">
      <div className="relative flex h-45 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:w-75">
        {/* Note: Save the actual screenshot of the translation comparison to your public folder */}
        <Image
          src="/images/language-translator/ap-powered.avif"
          alt="AI Translation preview"
          width={800}
          height={600}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover opacity-100"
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
            <Icon name="lucide:circle-check" className="h-5 w-5 text-slate-700" />
            <Text variant="paragraphMedium" className="text-slate-700">
              Instant bi-directional translation between English and Nepali
            </Text>
          </li>
          <li className="flex items-center gap-2">
            <Icon name="lucide:circle-check" className="h-5 w-5 text-slate-700" />
            <Text variant="paragraphMedium" className="text-slate-700">
              Natural language phrasing optimized for clear messaging
            </Text>
          </li>
        </ul>
      </div>
    </div>
  );
}
