import TopGradient from "@/app/(marketing)/faq/_components/TopGradient";
import Navbar from "@/components/layout/header/Navbar";
import HeroSection from "./components/HeroSection";
import KnowledgeBaseSection from "./components/KnowledgeBaseSection";
import LocationSection from "./components/LocationSection";
import PromoBannerSection from "./components/PromoBannerSection";

export default function page() {
  return (
    <main>
      <TopGradient />
      <Navbar />
      <HeroSection />
      <LocationSection />
      <KnowledgeBaseSection />
      <PromoBannerSection />
    </main>
  );
}
