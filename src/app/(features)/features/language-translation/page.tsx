import { BulkSmsSection, GettingStartedSection } from "@/components/features";
import featuresData from "@/data/features-page.json";

export default function LanguageTranslationFeatures() {
  return (
    <>
      <BulkSmsSection data={featuresData.languageTranslationSection} />
      <GettingStartedSection data={featuresData.languageTranslationSection.gettingStartedSection} />
    </>
  );
}
