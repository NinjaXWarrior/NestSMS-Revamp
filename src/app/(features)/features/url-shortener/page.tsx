import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function UrlShortnerFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.urlShortnerSection} />
      <GettingStartedSection data={featuresData.urlShortnerSection.gettingStartedSection} />
    </>
  );
}
