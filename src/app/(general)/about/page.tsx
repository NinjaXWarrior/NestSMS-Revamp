import HeroSection from "@/components/about/HeroSection";
import JourneySection from "@/components/about/JourneySection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import TrustedTeamsSection from "@/components/about/TrustedTeamsSection";
import { Container } from "@/components/common/layout";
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
      <HeroSection />
      <SocialProofSection />
      {/* <MissionVisionSection /> */}
      <TrustedTeamsSection />
      {/* <JourneySection /> */}
      <Container className="overflow-hidden">
        <TestimonialCarousel />
      </Container>
    </div>
  );
}
