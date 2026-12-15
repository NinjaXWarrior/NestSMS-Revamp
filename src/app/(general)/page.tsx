import dynamic from "next/dynamic";
import { CHRISTMAS_ENABLED } from "@/components/christmas/config";
import Snowfall from "@/components/christmas/Snowfall";
import XmasDecor from "@/components/christmas/XmasDecor";
import HeroSection from "@/components/home/HeroSection";
import TrustedBrandsSection from "@/components/home/TrustedBrands";
import WhyChooseUsSection from "@/components/home/WhyChooseUs";
import SmoothScroll from "@/components/providers/smooth-scroll";
import FaqSection from "@/components/reusable/FAQSection";
import SEOSchema from "@/components/schemas/HomeSchema";
import { HOME_FAQS } from "@/constants/faq-content";

// Lazy-loaded below-the-fold sections
const SocialProofSection = dynamic(() => import("@/components/home/SocialProofSection"));
const BulkSmsFeaturesSection = dynamic(() => import("@/components/home/BulkSmsFeaturesSection"));
const PricingSection = dynamic(() => import("@/components/home/PricingSection"));
const ResellerSection = dynamic(() => import("@/components/home/ResellerSection"));
const AdvancedFeaturesSection = dynamic(() => import("@/components/home/AdvanceFeature"));
const BulkSmsStack = dynamic(() => import("@/components/home/bulk-sms/BulkSmsStack"));
const TestimonialCarousel = dynamic(() => import("@/components/reusable/Testimonials"));

export const metadata = {
  title: " Bulk SMS in Nepal - #1 Bulk SMS Service in Nepal by NestSMS",
  description:
    "NestSMS provides reliable and affordable bulk SMS service in Nepal. Send OTPs, promotional SMS, alerts and reminders with fast, secure bulk SMS in Nepal.",
  keywords:
    "bulk sms service in nepal, bulk sms nepal, bulk sms service, bulk sms in nepal, bulk sms service provider in nepa",

  openGraph: {
    title: "Bulk SMS in Nepal - #1 Bulk SMS Service in Nepal by NestSMS",
    description:
      "NestSMS provides reliable and affordable bulk SMS service in Nepal. Send OTPs, promotional SMS, alerts and reminders with fast, secure bulk SMS in Nepal.",
    url: "/images/seo/nest_sms_og_image.png",
    siteName: "NestSMS",
    images: [
      {
        url: "/images/seo/nest_sms_og_image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bulk SMS in Nepal - #1 Bulk SMS Service in Nepal by NestSMS",
    description:
      "NestSMS provides reliable and affordable bulk SMS service in Nepal. Send OTPs, promotional SMS, alerts and reminders with fast, secure bulk SMS in Nepal.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};

export default function Homepage() {
  return (
    <div className="max-w-screen overflow-hidden">
      <SEOSchema />
      <SmoothScroll>
        <HeroSection />
        <TrustedBrandsSection titleClassName="text-xl!" rootClassName="sm:pt-10! " />
        <SocialProofSection />
        <BulkSmsFeaturesSection />
        <PricingSection />
        <ResellerSection />
        <AdvancedFeaturesSection />
        <BulkSmsStack />
        <WhyChooseUsSection />
        <TestimonialCarousel />
        {CHRISTMAS_ENABLED ? (
          // Snow drifting over the blue FAQ section, with baubles hanging from its top edge.
          <div className="relative">
            <FaqSection faqs={HOME_FAQS} />
            <Snowfall className="[--xmas-fall:1150px] [&>svg.flake]:text-white!" />
          </div>
        ) : (
          <FaqSection faqs={HOME_FAQS} />
        )}
      </SmoothScroll>
    </div>
  );
}
