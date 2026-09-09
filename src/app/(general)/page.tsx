import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import TrustedBrandsSection from "@/components/home/TrustedBrands";
import SmoothScroll from "@/components/providers/smooth-scroll";

// Lazy-loaded below-the-fold sections
const SocialProofSection = dynamic(() => import("@/components/home/SocialProofSection"));

const BulkSmsFeaturesSection = dynamic(() => import("@/components/home/BulkSmsFeaturesSection"));

const PricingSection = dynamic(() => import("@/components/home/PricingSection"));

const ResellerSection = dynamic(() => import("@/components/home/ResellerSection"));

const AdvancedFeaturesSection = dynamic(() => import("@/components/home/AdvanceFeature"));

const BulkSmsStack = dynamic(() => import("@/components/home/bulk-sms/BulkSmsStack"));

const TestimonialCarousel = dynamic(() => import("@/components/reusable/Testimonials"));

export default function Homepage() {
  return (
    <div className="max-w-screen overflow-hidden lg:p-2">
      <SmoothScroll>
        <HeroSection />
        <TrustedBrandsSection />

        <SocialProofSection />
        <BulkSmsFeaturesSection />
        <PricingSection />
        <ResellerSection />
        <AdvancedFeaturesSection />
        <BulkSmsStack />
        <TestimonialCarousel />
      </SmoothScroll>
    </div>
  );
}
