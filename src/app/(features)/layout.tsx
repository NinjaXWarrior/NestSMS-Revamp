import React from "react";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";
import { AllFeatureDropdown } from "./features/components/AllFeatureDropdown";
import FeatureSidebar from "./features/components/FeatureSidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="absolute top-0 right-0 left-0 h-[80vh] bg-linear-to-b from-[#AACEFF] via-[#AACEFF]/20 lg:m-2 lg:rounded-t-2xl" />
      <Container className="relative z-30 pt-20 pb-12 md:pt-30">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <Text as="h1" variant="heading1" weight="bold" className="mb-1 text-slate-900">
            Nest SMS Features
          </Text>
          <Text variant="subHeading" className="">
            Everything you need to create, automate, and scale high-impact SMS campaigns
            effortlessly.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-6 md:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:col-span-3 lg:block">
            <FeatureSidebar />
          </div>
          <div className="lg:col-span-3 lg:hidden">
            <AllFeatureDropdown />
          </div>
          <FlexColumn className="gap-6 md:gap-12 lg:col-span-9 lg:gap-16">{children}</FlexColumn>
        </div>
      </Container>
      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
