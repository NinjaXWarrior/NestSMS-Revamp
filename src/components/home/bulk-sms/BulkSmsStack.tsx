"use client";

import { DesktopCardStack } from "./DesktopCardStack";
import { MobileFeatureAccordion } from "./MobileFeatureAccordion";
import { useIsDesktop } from "./useIsDesktop";

export default function BulkSmsStack() {
  const { isDesktop, mounted } = useIsDesktop();

  // Before mount, render the lighter mobile markup to avoid layout shift
  // and unnecessary loading of desktop animation assets.
  if (!mounted) return <MobileFeatureAccordion />;

  return isDesktop ? <DesktopCardStack /> : <MobileFeatureAccordion />;
}
