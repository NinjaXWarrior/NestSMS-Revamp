// app/sms-calculator/page.tsx
import { Container } from "@/components/common/layout";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import ImprovedScrollSpySidebar from "@/components/reusable/ImprovedScrollSpySidebar";
import SmsCalculatorHeader from "./components/SmsCalculatorHeader";
import SmsCalculatorInteractive from "./components/SmsCalculatorInteractive";
import SmsInfoSections from "./components/SmsInfoSections";

const sidebarItems = [
  { id: "how-to-use", label: "How to Use" },
  { id: "gsm-vs-unicode", label: "GSM vs Unicode" },
  { id: "how-nest-sms-helps", label: "How Nest SMS Helps" },
  { id: "what-triggers-unicode", label: "Hidden Unicode" },
];

export default function SmsCalculatorPage() {
  return (
    <>
      <GradientWrapper
        rootClassName="py-5"
        src="/temporary/contact-gradient.png"
      >
        <Navbar />
        <Container className="relative z-10 pt-16 md:pt-24">
          <SmsCalculatorHeader />
          <SmsCalculatorInteractive />
        </Container>
      </GradientWrapper>
      <Container className="pb-12">
        {/* Bottom content: articles + sidebar */}
        <div className="grid w-full grid-cols-1 gap-16 lg:grid-cols-12">
          <SmsInfoSections />
          <ImprovedScrollSpySidebar
            items={sidebarItems}
            className="lg:col-span-4"
          />
        </div>
      </Container>
      <Footer />
    </>
  );
}
