import { Container, Text } from "@/components/common/layout";
import TableOfContents from "@/components/docs/TableOfContents";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";

type Mode = "toUnicode" | "toPreeti";

const CONTENT = {
  toUnicode: {
    slug: "preeti-to-unicode",
    title: "Preeti to Unicode Converter",
    steps: [
      "Paste or type your Preeti text in the left box.",
      "Read the Nepali Unicode result in the right box.",
      "Press Copy to use it in websites, emails or chat apps.",
    ],
    sections: [
      {
        id: "why-convert",
        title: "Why Convert Preeti to Unicode",
        text: [
          "Preeti text depends on the Preeti font. Without it, the text appears as English letters and symbols.",
          "Unicode Nepali can be read on most modern phones and computers, and it can be searched online.",
        ],
      },
      {
        id: "english-words",
        title: "Text With English Words",
        text: [
          "Preeti uses English keys to draw Nepali letters, so real English words may be converted too.",
          "Tick Keep English words if your text mixes both languages, then check the result.",
        ],
      },
    ],
  },
  toPreeti: {
    slug: "unicode-to-preeti",
    title: "Unicode to Preeti Converter",
    steps: [
      "Paste or type Nepali Unicode text in the left box.",
      "Check the Preeti preview in the right box.",
      "Press Copy Preeti code, paste into your document and apply the Preeti font.",
    ],
    sections: [
      {
        id: "when-preeti",
        title: "When You Need Preeti",
        text: [
          "Some offices, publishers and older documents still use the Preeti font.",
          "For websites, emails and chat apps, keep your text in Unicode.",
        ],
      },
      {
        id: "copy-options",
        title: "Which Copy Button to Use",
        text: [
          "Copy gives you the Nepali letters as Unicode.",
          "Copy Preeti code gives you the characters for a Preeti document. For example, नेपाल becomes g]kfn.",
        ],
      },
    ],
  },
};

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <Text
      as="h2"
      variant="heading3"
      weight="bold"
      id={id}
      className="mt-10 mb-4 scroll-mt-28 text-slate-900 first:mt-0"
    >
      {children}
    </Text>
  );
}

export default function PreetiInfo({ mode }: { mode: Mode }) {
  const { slug, title, steps, sections } = CONTENT[mode];
  const howTo = `How to Use the ${title}`;
  const toc = [
    { title: howTo, url: "#how-to-use", depth: 2 },
    ...sections.map((s) => ({ title: s.title, url: `#${s.id}`, depth: 2 })),
  ];

  return (
    <Container className="py-6 lg:py-10 lg:pb-16!">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <article className="text-lg leading-relaxed text-slate-600 lg:col-span-8">
          <Heading id="how-to-use">{howTo}</Heading>
          <ol className="list-decimal space-y-3 rounded-xl bg-blue-50 py-8 pr-8 pl-14 marker:font-semibold marker:text-blue-600">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          {sections.map((section) => (
            <section key={section.id} className="mt-3">
              <Heading id={section.id}>{section.title}</Heading>
              {section.text.map((line) => (
                <p key={line} className="mb-4">
                  {line}
                </p>
              ))}
            </section>
          ))}

          <FeedbackWidget docSlug={slug} docTitle={title} />
        </article>
        <aside className="hidden lg:col-span-4 lg:block">
          <TableOfContents toc={toc} title="On this page" />
        </aside>
      </div>
    </Container>
  );
}
