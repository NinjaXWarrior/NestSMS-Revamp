import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function BuiltInPaymentSystemFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.buildinPaymentSystem} />
      <GettingStartedSection data={featuresData.buildinPaymentSystem.gettingStartedSection} />
    </>
  );
}
