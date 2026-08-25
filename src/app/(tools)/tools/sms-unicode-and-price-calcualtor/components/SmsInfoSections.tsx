// app/sms-calculator/SmsInfoSections.tsx
import { Text } from "@/components/common/layout";
import contentData from "@/constants/sms-calculator-content.json";

export default function SmsInfoSections() {
  return (
    <div className="flex flex-col gap-10 lg:col-span-8">
      {/* Article 1: How to Use */}
      <article id="how-to-use">
        <Text
          as="h3"
          variant="heading3"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          How to Use the SMS Unicode & Pricing Calculator
        </Text>
        <ol className="flex list-decimal flex-col gap-3 pl-5 text-slate-700">
          <li>
            <Text variant="paragraphMedium" className="text-slate-700">
              Type or paste your text into the message box, check &quot;Type in
              Nepali,&quot; or choose one of our pre-built templates.
            </Text>
          </li>
          <li>
            <Text variant="paragraphMedium" className="text-slate-700">
              The tool automatically counts total characters, detects message
              encoding (GSM-7 or Unicode), and calculates exact message split
              segments.
            </Text>
          </li>
          <li>
            <Text variant="paragraphMedium" className="text-slate-700">
              Review the grid below your message to spot unencoded symbols or
              hidden Unicode emojis that might be inflating your character
              count.
            </Text>
          </li>
        </ol>
        <Text variant="paragraphSmall" className="mt-4 text-slate-500 italic">
          Note: Different HTML text editors or copy-pasting from Word documents
          often add hidden zero-width spaces or fancy quotes that trigger
          Unicode encoding. This tool exposes them.
        </Text>
      </article>

      {/* Article 2: GSM vs Unicode */}
      <article id="gsm-vs-unicode">
        <Text
          as="h3"
          variant="heading3"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          GSM vs. Unicode encoding: What&apos;s the difference?
        </Text>
        <div className="flex flex-col gap-4">
          <div>
            <Text
              variant="heading4"
              weight="semibold"
              className="mb-1 text-slate-900"
            >
              GSM-7
            </Text>
            <Text variant="paragraphMedium" className="text-slate-700">
              GSM-7 is the standard SMS encoding for basic English text and
              numbers. A single GSM message allows up to 160 characters before
              splitting into multi-parts.
            </Text>
          </div>
          <div>
            <Text
              variant="heading4"
              weight="semibold"
              className="mb-1 text-slate-900"
            >
              Unicode (UCS-2)
            </Text>
            <Text variant="paragraphMedium" className="text-slate-700">
              Unicode is used for non-standard characters like emojis, Nepali
              language, and special formatting (like smart quotes). A single
              Unicode SMS is limited to 70 characters.
            </Text>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                <th className="w-1/4 p-4 font-semibold">Feature</th>
                <th className="w-3/8 border-l border-slate-200 p-4 font-semibold">
                  GSM-7
                </th>
                <th className="w-3/8 border-l border-slate-200 p-4 font-semibold">
                  Unicode
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {contentData.table.map((row, i) => (
                <tr key={i}>
                  <td className="p-4 font-medium text-slate-900">
                    {row.feature}
                  </td>
                  <td className="border-l border-slate-200 p-4 text-slate-700">
                    {row.gsm}
                  </td>
                  <td className="border-l border-slate-200 p-4 text-slate-700">
                    {row.unicode}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* Article 3: How Nest SMS Helps */}
      <article id="how-nest-sms-helps">
        <Text
          as="h3"
          variant="heading3"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          How Nest SMS&apos;s Unicode Calculator Helps
        </Text>
        <Text variant="paragraphMedium" className="text-slate-700">
          Nest SMS&apos;s calculator acts as a developer-grade inspector for
          marketers and business owners. While standard letter counters leave
          you blind to invisible Unicode anomalies, our DETAILED grid highlights
          standard GSM (gray), GSM extensions (blue - taking up 2 spaces), and
          Unicode (yellow). Use our character cleaner to clean up your SMS copy,
          remove unwanted characters, and save your business significant costs
          when distributing bulk campaigns.
        </Text>
      </article>

      {/* Article 4: Hidden Unicode */}
      <article id="what-triggers-unicode">
        <Text
          as="h3"
          variant="heading3"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          What Triggers Hidden Unicode in Your SMS?
        </Text>
        <Text variant="paragraphMedium" className="mb-4 text-slate-700">
          Many SMS campaigns accidentally switch to Unicode (doubling credit
          costs) due to non-standard characters copied from word processors.
          Common culprits include:
        </Text>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-6">
          <ol className="flex list-decimal flex-col gap-2 pl-5 text-slate-700">
            <li>
              <Text variant="paragraphMedium">
                Smart/Curly Quotes (&quot;&quot;) instead of straight quotes
                (&quot;&quot;)
              </Text>
            </li>
            <li>
              <Text variant="paragraphMedium">
                Special Punctuation: Em dashes (—) or En dashes (–)
              </Text>
            </li>
            <li>
              <Text variant="paragraphMedium">
                Emojis & Symbols: 🔥, 🎉, 🚀, or currency signs
              </Text>
            </li>
            <li>
              <Text variant="paragraphMedium">
                Accented Letters & Non-Standard Spaces: Special characters that
                fall outside the standard GSM-7 alphabet set
              </Text>
            </li>
          </ol>
        </div>
      </article>

      {/* Feedback Widget */}
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 py-8">
        <Text
          variant="labelLarge"
          weight="semibold"
          className="mb-4 text-slate-800"
        >
          Did this help you locate ?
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
  );
}
