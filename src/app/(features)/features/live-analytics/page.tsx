import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function LiveAnalyticsFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.liveAnalyticsSection} />
      <GettingStartedSection data={featuresData.liveAnalyticsSection.gettingStartedSection} />
    </>
  );
}
