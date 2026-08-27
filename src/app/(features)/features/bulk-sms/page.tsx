"use client";

import { useState } from "react";
import { Container, Text } from "@/components/common/layout";
import Navbar from "@/components/layout/header/Navbar";
import {
  SearchBox,
  SidebarAccordion,
  FeatureBanner,
  BulkSmsSection,
  GettingStartedSection,
  type SidebarGroup,
} from "@/components/features";
import featuresData from "@/data/features-page.json";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";

export default function FeaturesSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarState, setSidebarState] = useState<SidebarGroup[]>(
    featuresData.sidebar as SidebarGroup[],
  );

  const toggleSidebarGroup = (groupId: string) => {
    setSidebarState((prev) =>
      prev.map((group) => (group.id === groupId ? { ...group, isOpen: !group.isOpen } : group)),
    );
  };

  return (
    <div className="relative ">
      
      <Container className="relative z-10 pt-16 pb-12 md:pt-30">
        {/* Page Header */}
        <div className="mb-12">
          <Text as="h1" variant="displaySmall" weight="bold" className="mb-3 text-slate-900">
            Nest SMS Features
          </Text>
          <Text variant="paragraphMedium" className="text-slate-600">
            Everything you need to create, automate, and scale high-impact SMS campaigns
            effortlessly.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT SIDEBAR */}
          <aside className="flex flex-col sticky top-10  h-fit gap-8 lg:col-span-3">
            {/* Search Box */}
            <div className="flex flex-col gap-4">
              <Text variant="labelLarge" weight="bold" className="text-slate-900">
                All Features
              </Text>
              <SearchBox value={searchQuery} onChange={setSearchQuery} />
            </div>

            {/* Navigation Accordion */}
            <SidebarAccordion groups={sidebarState} onToggleGroup={toggleSidebarGroup} />
          </aside>

          {/* RIGHT MAIN CONTENT */}
          <main className="flex flex-col gap-16 lg:col-span-9">
            {/* Hero Banner */}
            <FeatureBanner data={featuresData.banner} />

            {/* Bulk SMS Service Section */}
            <BulkSmsSection data={featuresData.bulkSmsSection} />

            {/* How To Get Started Section */}
            <GettingStartedSection data={featuresData.gettingStartedSection} />
          </main>
        </div>
      </Container>

      <FaqSection faqs={GENERAL_FAQS}/>
    </div>
  );
}
