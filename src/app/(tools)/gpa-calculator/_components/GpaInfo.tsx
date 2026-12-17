import { Container, Text } from "@/components/common/layout";
import TableOfContents from "@/components/docs/TableOfContents";
import FeedbackWidget from "@/components/reusable/FeedbackWidget";

const SECTIONS = [
  {
    id: "how-gpa",
    title: "How This GPA Is Calculated",
    text: [
      "Each mark out of 100 is matched to a grade point using the grade sheet above. The grade points are added and divided by the number of subjects.",
      "For example, grade points of 3.2, 4.0 and 3.6 give an average of 10.8 ÷ 3 = 3.60.",
    ],
  },
  {
    id: "official",
    title: "How the Official SEE GPA Differs",
    text: [
      "The official GPA is weighted by credit hours, so subjects with more teaching hours count for more: GPA = sum of (grade point × credit hours) ÷ total credit hours.",
      "Theory and internal assessment are also graded separately. This calculator gives a quick estimate, so use your official grade sheet for admissions or applications.",
    ],
  },
  {
    id: "ng",
    title: "What NG (Not Graded) Means",
    text: [
      "In the official system, each subject needs at least 35% in theory and 40% in internal assessment. A subject below either limit is marked NG.",
      "This calculator takes one total mark per subject, so it shows NG only when that total is below 35%.",
    ],
  },
];

const STEPS = [
  "Enter your mark out of 100 for each subject.",
  "Check the grade and grade point shown beside each mark.",
  "Once all subjects are filled in, read your average GPA. Press Reset to start again.",
];

const TOC = [
  { title: "How to Use the GPA Calculator", url: "#how-to-use", depth: 2 },
  ...SECTIONS.map((s) => ({ title: s.title, url: `#${s.id}`, depth: 2 })),
];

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

export default function GpaInfo() {
  return (
    <Container className="py-6 lg:py-10 lg:pb-16!">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <article className="text-lg leading-relaxed text-slate-600 lg:col-span-8">
          <Heading id="how-to-use">How to Use the GPA Calculator</Heading>
          <ol className="list-decimal space-y-3 rounded-xl bg-blue-50 py-8 pr-8 pl-14 marker:font-semibold marker:text-blue-600">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          {SECTIONS.map((section) => (
            <section key={section.id} className="mt-3">
              <Heading id={section.id}>{section.title}</Heading>
              {section.text.map((line) => (
                <p key={line} className="mb-4">
                  {line}
                </p>
              ))}
            </section>
          ))}

          <FeedbackWidget docSlug="gpa-calculator" docTitle="GPA Calculator" />
        </article>
        <aside className="hidden lg:col-span-4 lg:block">
          <TableOfContents toc={TOC} title="On this page" />
        </aside>
      </div>
    </Container>
  );
}
