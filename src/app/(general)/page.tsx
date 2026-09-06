import AdvancedFeaturesSection from "@/components/home/AdvanceFeature";
import BulkSmsStack from "@/components/home/bulk-sms/BulkSmsStack";
import BulkSmsFeaturesSection from "@/components/home/BulkSmsFeaturesSection";
import HeroSection from "@/components/home/HeroSection";
import PricingSection from "@/components/home/PricingSection";
import ResellerSection from "@/components/home/ResellerSection";
import SocialProofSection from "@/components/home/SocialProofSection";
import TrustedBrandsSection from "@/components/home/TrustedBrands";
import WhyChooseUsSection from "@/components/home/WhyChooseUs";
import SmoothScroll from "@/components/providers/smooth-scroll";
import TestimonialCarousel from "@/components/reusable/Testimonials";

export default function Homepage() {
  return (
    <div className="max-w-screen overflow-hidden">
      <SmoothScroll>
        <HeroSection />
        <TrustedBrandsSection />
        <SocialProofSection />
        <BulkSmsFeaturesSection />

        <PricingSection />
        <ResellerSection />
        <AdvancedFeaturesSection />
        <BulkSmsStack />
        <WhyChooseUsSection />
        <TestimonialCarousel />
      </SmoothScroll>
    </div>
  );
}
