"use client";

import dynamic from "next/dynamic";
import { MobileFeatureAccordion } from "./MobileFeatureAccordion";
import { useIsDesktop } from "./useIsDesktop";

const DesktopCardStack = dynamic(() =>
  import("./DesktopCardStack").then((module) => module.DesktopCardStack),
);

export default function BulkSmsStack() {
  const { isDesktop, mounted } = useIsDesktop();

  // Before mount, render the lighter mobile markup to avoid layout shift
  // and unnecessary loading of desktop animation assets.
  if (!mounted) return <MobileFeatureAccordion />;

  return isDesktop ? <DesktopCardStack /> : <MobileFeatureAccordion />;
}
