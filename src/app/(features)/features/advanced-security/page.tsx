import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function AdvanceSecurityFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.advanceSecuritySection} />
      <GettingStartedSection data={featuresData.gettingStartedSection} />
    </>
  );
}
