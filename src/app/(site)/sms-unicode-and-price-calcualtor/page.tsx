// app/sms-calculator/page.tsx
import { Container } from "@/components/common/layout";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import SidebarMenu from "./components/SidebarMenu";
import SmsCalculatorHeader from "./components/SmsCalculatorHeader";
import SmsCalculatorInteractive from "./components/SmsCalculatorInteractive";
import SmsInfoSections from "./components/SmsInfoSections";

export default function SmsCalculatorPage() {
  return (
    <section className="relative bg-white pb-12">
      <GradientWrapper
        rootClassName="py-5"
        src="/temporary/contact-gradient.png"
      >
        <Container className="relative z-10 pt-16 md:pt-24">
          <SmsCalculatorHeader />
          <SmsCalculatorInteractive />
        </Container>
      </GradientWrapper>
      <Container className="">
        {/* Bottom content: articles + sidebar */}
        <div className="grid w-full grid-cols-1 gap-16 lg:grid-cols-12">
          <SmsInfoSections />
          <SidebarMenu />
        </div>
      </Container>
    </section>
  );
}
