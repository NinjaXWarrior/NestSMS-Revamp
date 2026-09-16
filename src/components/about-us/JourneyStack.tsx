"use client";

import { useIsDesktop } from "@/components/home/bulk-sms/useIsDesktop";
import { DesktopJourneyStack } from "./DesktopJourneyStack";
import { MobileJourneyAccordion } from "./MobileJourneyAccordion";

export default function JourneyStack() {
  const { isDesktop, mounted } = useIsDesktop();

  // Before mount, render the lighter mobile markup to avoid layout shift
  // and unnecessary loading of desktop animation assets.
  if (!mounted) return <MobileJourneyAccordion />;

  return isDesktop ? <DesktopJourneyStack /> : <MobileJourneyAccordion />;
}
