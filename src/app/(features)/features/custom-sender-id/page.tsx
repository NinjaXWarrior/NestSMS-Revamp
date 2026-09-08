import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function CustomSenderIDFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.customSenderSection} />
      <GettingStartedSection data={featuresData.customSenderSection.gettingStartedSection} />
    </>
  );
}
