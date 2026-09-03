import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function ResellerApiFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.resellerApiSection} />
      <GettingStartedSection data={featuresData.resellerApiSection.gettingStartedSection} />
    </>
  );
}
