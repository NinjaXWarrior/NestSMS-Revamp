import { Container, Text } from "@/components/common/layout";
import TableOfContents from "@/components/docs/TableOfContents";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";

const TITLE = "How to Use the Roman to Nepali Converter";

const TOC = [
  { title: TITLE, url: "#how-to-use", depth: 2 },
  { title: "Typing Special Nepali Marks", url: "#special-marks", depth: 2 },
];

const STEPS = [
  "Type Nepali in English letters into the text box, or paste text you have already written.",
  "Press space or Enter, or pause briefly, and the word changes to Nepali. Pasted text converts all at once.",
  "Check the result, pick another spelling if one is offered, then press Copy.",
];

const MARKS = [
  { mark: "ँ", name: "Chandrabindu", key: "~", example: "maa~ → माँ" },
  { mark: "ं", name: "Shirbindu", key: "^", example: "chaa^d → चांद" },
  { mark: "ः", name: "Visarga", key: "H", example: "duHkha → दुःख" },
  { mark: "्", name: "Half letter", key: "/", example: "k/ → क्" },
  { mark: "ृ", name: "Ri-kar", key: "R", example: "kR → कृ" },
  { mark: "।", name: "Full stop", key: "|", example: "| → ।" },
  { mark: "ट ठ ड ढ", name: "Retroflex letters", key: "Ta Tha Da Dha", example: "Ta → ट" },
  { mark: "ण", name: "Retroflex na", key: "nna", example: "nna → ण" },
  { mark: "ष", name: "Retroflex sha", key: "Sha", example: "Sha → ष" },
];

export default function HowToUse() {
  return (
    <Container className="py-6 lg:py-10 lg:pb-16!">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <article className="text-slate-600 lg:col-span-8">
          <Text
            as="h2"
            variant="heading3"
            weight="bold"
            id="how-to-use"
            className="mb-6 scroll-mt-28 text-slate-900"
          >
            {TITLE}
          </Text>
          <ol className="list-decimal space-y-3 rounded-xl bg-blue-50 py-8 pr-8 pl-14 text-lg leading-relaxed marker:font-semibold marker:text-blue-600">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-6 text-lg leading-relaxed">
            That’s it! Your Nepali Unicode text is ready to paste into a message, document or
            website.
          </p>

          <Text
            as="h2"
            variant="heading3"
            weight="bold"
            id="special-marks"
            className="mt-10 mb-4 scroll-mt-28 text-slate-900"
          >
            Typing Special Nepali Marks
          </Text>
          <p className="mb-4 text-lg leading-relaxed">
            Some Nepali marks and letters need a special key. Capital letters matter, so type them
            exactly as shown.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left">
              <thead className="bg-blue-50 text-slate-900">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Nepali
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Type
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Example
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MARKS.map(({ mark, name, key, example }) => (
                  <tr key={key}>
                    <td className="px-4 py-3">
                      <span lang="ne" className="block text-xl text-slate-900">
                        {mark}
                      </span>
                      <span className="text-sm">{name}</span>
                    </td>
                    <td className="px-4 py-3">
                      <code className="rounded bg-slate-100 px-2 py-1">{key}</code>
                    </td>
                    <td className="px-4 py-3 text-lg">{example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FeedbackWidget docSlug="roman-to-nepali" docTitle="Roman to Nepali Converter" />
        </article>
        <aside className="hidden lg:col-span-4 lg:block">
          <TableOfContents toc={TOC} title="On this page" />
        </aside>
      </div>
    </Container>
  );
}
