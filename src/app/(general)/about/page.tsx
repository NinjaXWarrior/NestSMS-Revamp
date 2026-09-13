import TopGradient from "@/app/(marketing)/faq/_components/TopGradient";
import HeroSection from "@/components/about/HeroSection";
import JourneyStack from "@/components/about/JourneyStack";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import SocialProofSection from "@/components/home/SocialProofSection";
import SmoothScroll from "@/components/providers/smooth-scroll";

export const metadata = {
  title: "About Us | Nest SMS",
  description:
    "Nest SMS bridges the gap between Nepali businesses and their customers with reliable, high-volume bulk SMS.",
};

export default function AboutPage() {
  return (
    <div className="max-w-screen overflow-hidden">
      <TopGradient />
      <SmoothScroll>
        <HeroSection />
        <SocialProofSection />
        <MissionVisionSection />
        <JourneyStack />
      </SmoothScroll>
    </div>
  );
}
