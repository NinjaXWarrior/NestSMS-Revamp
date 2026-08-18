import { Container } from "@/components/common/layout";
import AdvancedFeaturesSection from "@/components/home/AdvanceFeature";
import BulkSmsStack from "@/components/home/BulkSmsStack";
import PricingSection from "@/components/home/PricingSection";
import ResellerSection from "@/components/home/ResellerSection";
import SocialProofSection from "@/components/home/SocialProofSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUs";
import TestimonialCarousel from "@/components/reusable/Testimonials";

export default function Homepage() {
  return (
    <Container className="py-8">
      <SocialProofSection />
      <PricingSection />
      <ResellerSection />
      <AdvancedFeaturesSection />
      {/* <BulkSmsStack /> */}
      <WhyChooseUsSection />
      <TestimonialCarousel />
    </Container>
  );
}
