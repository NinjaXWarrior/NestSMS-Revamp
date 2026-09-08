import Navbar from "@/components/layout/header/Navbar";
import HeroSection from "./components/HeroSection";
import KnowledgeBaseSection from "./components/KnowledgeBaseSection";
import LocationSection from "./components/LocationSection";
import PromoBannerSection from "./components/PromoBannerSection";

export default function page() {
  return (
    <main className="rounded-2xl lg:p-2">
      <Navbar />
      <div className="rounded-t-xl bg-linear-to-b from-[#AACEFF] via-[#AACEFF]/20">
        <HeroSection />
        <LocationSection />
      </div>
      <KnowledgeBaseSection />
      <PromoBannerSection />
    </main>
  );
}
