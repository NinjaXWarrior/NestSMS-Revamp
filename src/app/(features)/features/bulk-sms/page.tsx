import { BulkSmsSection, FeatureBanner, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function BulkSMSFeatures() {
  return (
    <>
      <FeatureBanner data={featuresData.banner} />
      <BulkSmsSection data={featuresData.bulkSmsSection} />
      <GettingStartedSection data={featuresData.gettingStartedSection} />
    </>
  );
}
