import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import HeroSection from "./components/HeroSection";
import KnowledgeBaseSection from "./components/KnowledgeBaseSection";
import LocationSection from "./components/LocationSection";
import PromoBannerSection from "./components/PromoBannerSection";

export default function page() {
  return (
    <>
      <GradientWrapper
        rootClassName="py-5"
        src="/temporary/contact-gradient.png"
      >
        <Navbar />
        <HeroSection />
        <LocationSection />
      </GradientWrapper>
      <KnowledgeBaseSection />
      <PromoBannerSection />
      <Footer invertColors={true} />
    </>
  );
}
