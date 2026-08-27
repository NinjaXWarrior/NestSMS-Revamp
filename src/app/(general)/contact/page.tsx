import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import { GENERAL_FAQS } from "@/constants/faq-content";
import HeroSection from "./components/HeroSection";
import KnowledgeBaseSection from "./components/KnowledgeBaseSection";
import LocationSection from "./components/LocationSection";
import PromoBannerSection from "./components/PromoBannerSection";

export default function page() {
  return (
    <>
      <GradientWrapper rootClassName="py-5" src="/temporary/contact-gradient.png">
        <Navbar />
        <HeroSection />
        <LocationSection />
      </GradientWrapper>
      <KnowledgeBaseSection />
      <PromoBannerSection />
      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
