import { Container } from "@/components/common/layout";
import AdvancedFeaturesSection from "@/components/home/AdvanceFeature";
import BulkSmsFeaturesSection from "@/components/home/BulkSmsFeaturesSection";
import BulkSmsStack from "@/components/home/BulkSmsStack";
import HowItWorksWorkflow from "@/components/home/how-it-works/HowItWorksWorkflow";
import PricingSection from "@/components/home/PricingSection";
import ResellerSection from "@/components/home/ResellerSection";
import SocialProofSection from "@/components/home/SocialProofSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUs";
import TestimonialCarousel from "@/components/reusable/Testimonials";

export default function Homepage() {
  return (
    <div className="max-w-screen overflow-hidden">
      <HowItWorksWorkflow />
      <BulkSmsFeaturesSection />
      <Container className="overflow-hidden py-8">
        <SocialProofSection />
        <PricingSection />
        <ResellerSection />
        <AdvancedFeaturesSection />
        {/* <BulkSmsStack /> */}
        <WhyChooseUsSection />
        <TestimonialCarousel />
      </Container>
    </div>
  );
}
