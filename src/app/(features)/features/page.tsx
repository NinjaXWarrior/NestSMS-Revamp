import { BulkSmsSection, FeatureBanner, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export const metadata = {
  title: "Nest SMS Features - Explore Our Bulk SMS Platform",
  description:
    "Discover Nest SMS features for easier messaging, including SMS campaigns, Sender ID, live analytics, scheduling, reseller tools, AI features and more.",
  openGraph: {
    title: "Nest SMS Features - Explore Our Bulk SMS Platform",
    description:
      "Discover Nest SMS features for easier messaging, including SMS campaigns, Sender ID, live analytics, scheduling, reseller tools, AI features and more.",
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
    title: "Nest SMS Features - Explore Our Bulk SMS Platform",
    description:
      "Discover Nest SMS features for easier messaging, including SMS campaigns, Sender ID, live analytics, scheduling, reseller tools, AI features and more.",
    images: ["/images/seo/nest_sms_og_image.png"],
  },
};

export default function FeaturesPage() {
  const sections = [
    {
      id: "bulk-sms",
      sectionData: featuresData.bulkSmsSection,
      gettingStartedData: featuresData.bulkSmsSection.gettingStartedSection,
    },
    {
      id: "custom-sender-id",
      sectionData: featuresData.customSenderSection,
      gettingStartedData: featuresData.customSenderSection.gettingStartedSection,
    },
    {
      id: "sms-campaign",
      sectionData: featuresData.smsCampaigns,
      gettingStartedData: featuresData.smsCampaigns.gettingStartedSection,
    },
    {
      id: "live-analytics",
      sectionData: featuresData.liveAnalyticsSection,
      gettingStartedData: featuresData.liveAnalyticsSection.gettingStartedSection,
    },
    {
      id: "dynamic-templates",
      sectionData: featuresData.dynamicTemplatesSection,
      gettingStartedData: featuresData.dynamicTemplatesSection.gettingStartedSection,
    },
    {
      id: "reseller-dashboard",
      sectionData: featuresData.resellerDashboardSection,
      gettingStartedData: featuresData.resellerDashboardSection.gettingStartedSection,
    },
    {
      id: "reseller-api",
      sectionData: featuresData.resellerApiSection,
      gettingStartedData: featuresData.resellerApiSection.gettingStartedSection,
    },
    // {
    //   id: "ai-sms-generation",
    //   sectionData: featuresData.aiSMSGeneratorSection,
    //   gettingStartedData: featuresData.aiSMSGeneratorSection.gettingStartedSection,
    // },
    {
      id: "content-filtering",
      sectionData: featuresData.contentFilteringSection,
      gettingStartedData: featuresData.contentFilteringSection.gettingStartedSection,
    },
    // {
    //   id: "language-translation",
    //   sectionData: featuresData.languageTranslationSection,
    //   gettingStartedData: featuresData.languageTranslationSection.gettingStartedSection,
    // },
    {
      id: "advanced-security",
      sectionData: featuresData.advanceSecuritySection,
      gettingStartedData: featuresData.advanceSecuritySection.gettingStartedSection,
    },
    {
      id: "built-in-payment-system",
      sectionData: featuresData.buildinPaymentSystem,
      gettingStartedData: featuresData.buildinPaymentSystem.gettingStartedSection,
    },
    {
      id: "url-shortener",
      sectionData: featuresData.urlShortnerSection,
      gettingStartedData: featuresData.urlShortnerSection.gettingStartedSection,
    },
  ];

  return (
    <>
      <FeatureBanner data={featuresData.banner} />
      {sections.map(({ id, sectionData, gettingStartedData }) => (
        <div
          key={id}
          id={id}
          className="scroll-mt-24 space-y-4 pt-8 [contain-intrinsic-size:auto_1200px] [content-visibility:auto] sm:space-y-6 lg:space-y-8 lg:pt-16"
        >
          <BulkSmsSection data={sectionData} />
          <GettingStartedSection data={gettingStartedData} />
        </div>
      ))}
    </>
  );
}
