import { Text } from "@/components/common/layout";
import { TRANSLATOR_CONSTANTS } from "@/constants/translator";

export default function TranslatorInfoSections() {
  const translatorData = TRANSLATOR_CONSTANTS;

  return (
    <div className="flex flex-col gap-10 lg:col-span-8">
      {/* Article 1: How to Use */}
      <article id="how-to-use">
        <Text
          as="h3"
          variant="heading4"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          How to Use the SMS Translate & Character Counter?
        </Text>
        <ol className="flex list-decimal flex-col gap-3 pl-5 text-slate-700">
          {translatorData.instructions.map((item, idx) => (
            <li key={idx}>
              <Text variant="paragraphMedium" className="text-slate-700">
                {item}
              </Text>
            </li>
          ))}
        </ol>
      </article>

      {/* Article 2: Use Cases */}
      <article id="use-cases" className="border-t border-slate-200 pt-10">
        <Text
          as="h3"
          variant="heading4"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          {translatorData.useCases.title}
        </Text>
        <Text
          variant="paragraphMedium"
          className="leading-relaxed text-slate-700"
        >
          {translatorData.useCases.description}
        </Text>
      </article>

      {/* Article 3: Why Use */}
      <article id="why-use">
        <Text
          as="h3"
          variant="heading4"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          {translatorData.whyUse.title}
        </Text>
        <Text
          variant="paragraphMedium"
          className="leading-relaxed text-slate-700"
        >
          {translatorData.whyUse.description}
        </Text>
      </article>

      {/* Feedback Widget */}
      <div className="border-t border-slate-200 pt-10">
        <Text
          as="h3"
          variant="heading4"
          weight="bold"
          className="mb-6 text-slate-900"
        >
          Related Articles
        </Text>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 py-8">
          <Text
            variant="labelLarge"
            weight="medium"
            className="mb-4 text-slate-600"
          >
            Did this answer your question?
          </Text>
          <div className="flex gap-4">
            <button className="text-2xl transition-transform hover:scale-125 focus:outline-none">
              😞
            </button>
            <button className="text-2xl transition-transform hover:scale-125 focus:outline-none">
              😐
            </button>
            <button className="text-2xl transition-transform hover:scale-125 focus:outline-none">
              😀
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
