import { Container, Text } from "@/components/common/layout";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import GpaCalculator from "./_components/GpaCalculator";
import GpaInfo from "./_components/GpaInfo";

const GPA_FAQ = [
  {
    id: "1",
    question: "What is the highest GPA?",
    answer: "4.0, which needs A+ (90% or above) in every subject.",
  },
  {
    id: "2",
    question: "Is this the official SEE GPA?",
    answer:
      "No. It is a simple average. The official GPA is weighted by credit hours and grades theory and internal assessment separately.",
  },
  {
    id: "3",
    question: "Are my marks saved?",
    answer: "No. They are cleared when you reload the page.",
  },
  {
    id: "4",
    question: "Can I enter decimal marks?",
    answer: "Yes, up to two decimal places, such as 72.5.",
  },
];

export const metadata = {
  title: "GPA Calculator - Convert Marks to Grades",
  description: "Enter your subject marks to see each grade, grade point and average GPA.",
};

export default function GpaCalculatorPage() {
  return (
    <>
      <Navbar />
      <Container className="relative z-10 pt-24 lg:pt-35!">
        <div className="mx-auto mb-6 max-w-2xl text-center md:mb-12">
          <Text as="h1" variant="heading1" weight="bold" className="mb-4 text-slate-900">
            GPA Calculator
          </Text>
          <Text
            variant="paragraphXLarge"
            weight="medium"
            className="mx-auto max-w-170 text-slate-800"
          >
            Enter your marks to see the grade for each subject and your average GPA.
          </Text>
        </div>
        <GpaCalculator />
      </Container>
      <GpaInfo />
      <FaqSection faqs={GPA_FAQ} />
    </>
  );
}
