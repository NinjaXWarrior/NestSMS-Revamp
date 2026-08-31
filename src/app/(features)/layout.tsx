import React from "react";
import { Container, FlexColumn, Text } from "@/components/common/layout";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";
import FeatureSidebar from "./features/components/FeatureSidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <Container className="relative z-10 pt-16 pb-12 md:pt-30">
        {/* Page Header */}
        <div className="mb-12">
          <Text as="h1" variant="heading1" weight="bold" className="mb-1 text-slate-900">
            Nest SMS Features
          </Text>
          <Text variant="paragraphLarge" className="text-[#666666]">
            Everything you need to create, automate, and scale high-impact SMS campaigns
            effortlessly.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <FeatureSidebar />
          <FlexColumn className="gap-16 lg:col-span-9">{children}</FlexColumn>
        </div>
      </Container>
      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
