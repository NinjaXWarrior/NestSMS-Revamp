import HeroSection from "@/components/about/HeroSection";
import JourneyStack from "@/components/about/JourneyStack";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import TrustedTeamsSection from "@/components/about/TrustedTeamsSection";
import { Container } from "@/components/common/layout";
import SocialProofSection from "@/components/home/SocialProofSection";
import SmoothScroll from "@/components/providers/smooth-scroll";
import TestimonialCarousel from "@/components/reusable/Testimonials";

export const metadata = {
  title: "About Us | Nest SMS",
  description:
    "Nest SMS bridges the gap between Nepali businesses and their customers with reliable, high-volume bulk SMS.",
};

export default function AboutPage() {
  return (
    <div className="max-w-screen overflow-hidden">
      <SmoothScroll>
        <HeroSection />
        <SocialProofSection />
        <MissionVisionSection />

        <JourneyStack />
        <Container className="overflow-hidden">
          <TestimonialCarousel />
        </Container>
      </SmoothScroll>
    </div>
  );
}
