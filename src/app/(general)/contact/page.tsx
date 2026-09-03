import Navbar from "@/components/layout/header/Navbar";
import GradientWrapper from "@/components/reusable/GradientWrapper";
import { CLOUD_BG_URL } from "@/constants/global";
import HeroSection from "./components/HeroSection";
import KnowledgeBaseSection from "./components/KnowledgeBaseSection";
import LocationSection from "./components/LocationSection";
import PromoBannerSection from "./components/PromoBannerSection";

export default function page() {
  return (
    <main className="rounded-2xl lg:p-2">
      <Navbar />
      <div className="rounded-t-xl bg-linear-to-b from-[#AACEFF] via-white">
        <HeroSection />
        <LocationSection />
      </div>
      <KnowledgeBaseSection />
      <PromoBannerSection />
    </main>
  );
}
