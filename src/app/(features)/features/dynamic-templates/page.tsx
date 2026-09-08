import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function DynamicTemplatesFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.dynamicTemplatesSection} />
      <GettingStartedSection data={featuresData.dynamicTemplatesSection.gettingStartedSection} />
    </>
  );
}
