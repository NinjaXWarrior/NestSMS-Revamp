"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { Container, Text } from "@/components/common/layout";
import featuresData from "@/data/features-page.json";
import { cn } from "@/lib/utils";

// --- Types ---
interface SidebarItem {
  id: string;
  label: string;
  badge?: string;
}

interface SidebarGroup {
  id: string;
  title: string;
  badge?: string;
  isOpen: boolean;
  items: SidebarItem[];
}

// --- Main Component ---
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
    <div className="relative min-h-screen bg-white pb-20">
      {/* Background Header Gradient */}
      <div className="pointer-events-none absolute top-0 left-0 h-[500px] w-full bg-gradient-to-b from-[#e5effe] to-white" />

      <Container className="relative z-10 pt-16 md:pt-24">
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
          <aside className="flex flex-col gap-8 lg:col-span-3">
            {/* Search Box */}
            <div className="flex flex-col gap-4">
              <Text variant="labelLarge" weight="bold" className="text-slate-900">
                All Features
              </Text>
              <div className="relative w-full">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Icon name="lucide:search" className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search Features"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Navigation Accordion */}
            <nav className="sticky top-5 flex flex-col gap-2">
              {sidebarState.map((group) => (
                <div key={group.id} className="flex flex-col">
                  {/* Group Header */}
                  <button
                    onClick={() => toggleSidebarGroup(group.id)}
                    className="flex w-full items-center justify-between py-0 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <Text variant="labelMedium" className="text-slate-700">
                        {group.title}
                      </Text>
                      <Icon
                        name="lucide:chevron-up"
                        className={cn(
                          "h-3 w-3 text-slate-400 transition-transform",
                          !group.isOpen && "rotate-180",
                        )}
                      />
                    </div>
                    {group.badge && (
                      <span className="rounded-full bg-[#1da1f2] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                        {group.badge}
                      </span>
                    )}
                  </button>

                  {/* Group Items */}
                  {group.isOpen && (
                    <ul className="mt-2 flex flex-col gap-1 pl-2">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="flex items-center justify-between rounded-md px-2 py-1 text-slate-600 transition-colors"
                          >
                            <Text variant="paragraphSmall" className="inherit">
                              {item.label}
                            </Text>
                            {item.badge && (
                              <span className="rounded-full bg-[#1da1f2] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                                {item.badge}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </nav>
          </aside>

          {/* RIGHT MAIN CONTENT */}
          <main className="flex flex-col gap-16 lg:col-span-9">
            {/* Hero Banner */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#1199ee] p-8 sm:flex-row sm:items-center sm:p-10 lg:p-12">
              {/* Text Content */}
              <div className="relative z-10 flex max-w-sm flex-col gap-4 text-white sm:pr-8">
                <div className="flex items-center gap-3">
                  <Text variant="labelSmall" className="text-blue-100">
                    {featuresData.banner.version}
                  </Text>
                  <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
                    <Text variant="labelSmall" weight="medium" className="text-white">
                      {featuresData.banner.tag}
                    </Text>
                  </span>
                </div>
                <Text as="h2" variant="heading3" weight="bold" className="leading-tight text-white">
                  {featuresData.banner.title}
                </Text>
                <Text variant="paragraphSmall" className="text-blue-50">
                  {featuresData.banner.description}
                </Text>
              </div>

              {/* Dashboard Mockup Image */}
              <div className="relative mt-8 h-48 w-full sm:mt-0 sm:h-64 sm:w-1/2 lg:h-[280px]">
                {/* Note: Save your dashboard crop as features-dashboard.png in public/images/sections/ */}
                <Image
                  src={featuresData.banner.image}
                  alt="Dashboard Preview"
                  fill
                  className="object-contain object-right"
                />
              </div>
            </div>

            {/* Bulk SMS Service Section */}
            <section className="flex flex-col gap-10 border-b border-slate-100 pb-16">
              {/* Header */}
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <Text
                  as="h3"
                  variant="heading2"
                  weight="bold"
                  className="whitespace-pre-line text-slate-900 md:w-1/2"
                >
                  {featuresData.bulkSmsSection.title}
                </Text>
                <Text variant="paragraphMedium" className="text-slate-600 md:w-1/2">
                  {featuresData.bulkSmsSection.description}
                </Text>
              </div>

              {/* Map Graphic */}
              <div className="relative aspect-[16/9] w-full rounded-2xl bg-[#eef1f6] p-4 sm:p-8 md:aspect-[21/9]">
                {/* Note: Save your map graphic as nepal-map-features.png in public/images/sections/ */}
                <Image
                  src={featuresData.bulkSmsSection.mapImage}
                  alt="Nepal map with users"
                  fill
                  className="object-contain p-4"
                />
              </div>

              {/* Sub-Features Grid */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {featuresData.bulkSmsSection.subFeatures.map((feature, idx) => (
                  <div key={idx} className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 shadow-sm">
                        <Icon name={feature.icon} className="h-4 w-4" />
                      </div>
                      <Text variant="labelLarge" weight="bold" className="text-slate-900">
                        {feature.title}
                      </Text>
                    </div>
                    <Text variant="paragraphSmall" className="leading-relaxed text-slate-500">
                      {feature.description}
                    </Text>
                  </div>
                ))}
              </div>
            </section>

            {/* How To Get Started Section */}
            <section className="flex flex-col gap-10 pb-12">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <Text
                  as="h3"
                  variant="heading2"
                  weight="bold"
                  className="whitespace-pre-line text-slate-900 md:w-1/2"
                >
                  {featuresData.gettingStartedSection.title}
                </Text>
                <Text variant="paragraphMedium" className="text-slate-600 md:w-1/3">
                  {featuresData.gettingStartedSection.description}
                </Text>
              </div>

              {/* Video Placeholder */}
              <div className="group relative flex aspect-video w-full cursor-pointer items-center justify-center rounded-2xl bg-[#f0f2f5] transition-colors hover:bg-[#e4e7ec]">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Icon name="lucide:play" className="ml-1 h-8 w-8 text-slate-400" />
                </div>
              </div>
            </section>
          </main>
        </div>
      </Container>
    </div>
  );
}
