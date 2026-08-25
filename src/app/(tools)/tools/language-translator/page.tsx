import { Container } from "@/components/common/layout";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import ImprovedScrollSpySidebar from "@/components/reusable/ImprovedScrollSpySidebar";
import { GENERAL_FAQS } from "@/constants/faq-content";
import AIFeatureHighlight from "./components/AIFeatureHighlight";
import TranslatorHeader from "./components/TranslatorHeader";
import TranslatorInfoSections from "./components/TranslatorInfoSections";
import TranslatorInterface from "./components/TranslatorInterface";

const sidebarItems = [
  { id: "how-to-use", label: "How to Use" },
  { id: "use-cases", label: "Use Cases" },
  { id: "why-use", label: "Why Use This Tool" },
];

export default function TranslatorPage() {
  return (
    <>
      <GradientWrapper
        rootClassName="py-5"
        src="/temporary/contact-gradient.png"
      >
        <Navbar />
        <Container className="relative z-10 pt-16 md:pt-24">
          <TranslatorHeader />
          <TranslatorInterface />
        </Container>
      </GradientWrapper>

      <Container className="py-12">
        <AIFeatureHighlight />
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-16 lg:grid-cols-12">
          <TranslatorInfoSections />
          <ImprovedScrollSpySidebar
            items={sidebarItems}
            className="lg:col-span-4"
          />
        </div>
      </Container>

      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
