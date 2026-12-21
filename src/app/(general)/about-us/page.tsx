import TopGradient from "@/app/(marketing)/faq/_components/TopGradient";
import HeroSection from "@/components/about-us/HeroSection";
import JourneyStack from "@/components/about-us/JourneyStack";
import MissionVisionSection from "@/components/about-us/MissionVisionSection";
import SocialProofSection from "@/components/home/SocialProofSection";
import TestimonialCarousel from "@/components/reusable/Testimonials";

export const metadata = {
  title: "About Us | Nest SMS",
  description:
    "Nest SMS bridges the gap between Nepali businesses and their customers with reliable, high-volume bulk SMS.",
};

export default function AboutPage() {
  return (
    <div className="max-w-screen overflow-hidden">
      <TopGradient />
      <HeroSection />
      <SocialProofSection />
      <MissionVisionSection />
      <JourneyStack />
      <TestimonialCarousel />
    </div>
  );
}
