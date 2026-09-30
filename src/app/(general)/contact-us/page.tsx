import dynamic from "next/dynamic";
import TopGradient from "@/app/(marketing)/faq/_components/TopGradient";
import Navbar from "@/components/layout/header/Navbar";
import HeroSection from "./components/HeroSection";

const KnowledgeBaseSection = dynamic(() => import("./components/KnowledgeBaseSection"));
const LocationSection = dynamic(() => import("./components/LocationSection"));
const PromoBannerSection = dynamic(() => import("./components/PromoBannerSection"));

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
