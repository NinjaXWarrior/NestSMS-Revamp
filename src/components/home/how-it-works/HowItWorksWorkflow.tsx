"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container, Text } from "@/components/common/layout";
import { MESSAGE_TEMPLATES } from "@/constants/home";
import { WorkflowTab } from "@/types/home";
import ComposeMessageTab from "./ComposeMessageTab";
import SentTab from "./SentTab";
import TabNavigation from "./TabNavigation";
import UploadContactsTab from "./UploadContactsTab";

export default function HowItWorksWorkflow() {
  const [activeTab, setActiveTab] = useState<WorkflowTab>("upload");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("order-confirmation");
  const [message, setMessage] = useState<string>(MESSAGE_TEMPLATES[0].content);
  const [isNepali, setIsNepali] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);

  // Step 1: Upload simulation
  const handleUploadInteraction = useCallback(() => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setActiveTab("compose");
    }, 2000);
  }, []);

  // Step 2: Select template
  const handleSelectTemplate = useCallback((templateId: string) => {
    setSelectedTemplate(templateId);
    const found = MESSAGE_TEMPLATES.find((t) => t.id === templateId);
    if (found) {
      setMessage(found.content);
    }
  }, []);

  // Step 2: Send SMS
  const handleSendMessage = useCallback(() => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setActiveTab("sent");
    }, 700);
  }, []);

  const handleTabChange = useCallback((tab: WorkflowTab) => {
    setActiveTab(tab);
  }, []);

  const handleMessageChange = useCallback((value: string) => {
    setMessage(value);
  }, []);

  const handleToggleNepali = useCallback((checked: boolean) => {
    setIsNepali(checked);
  }, []);

  // Refresh ScrollTrigger when tab content changes height
  useEffect(() => {
    // Debounce + rAF to let the new tab content render and settle before
    // recalculating all ScrollTrigger positions (including pinned sections).
    const timer = setTimeout(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const getSubtitle = () => {
    switch (activeTab) {
      case "upload":
      case "sent":
        return "Use natural language to edit, resize, or adapt assets in bulk, with your brand kit and creative library already built in.";
      case "compose":
        return "Create personalized promotional or OTP copy manually, or use our customizable template tools to generate custom drafts";
    }
  };

  return (
    <section className="relative overflow-visible py-16 sm:mt-12 sm:mb-6">
      <div className="absolute top-0 right-0 left-0 z-0 h-5 bg-linear-to-b from-white" />
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-10 bg-linear-to-t from-white" />

      <div className="absolute inset-0 -z-10">
        <div className="relative h-full w-full">
          <Image
            src="/images/home/background.avif"
            alt="How it works background"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </div>

      <Container className="relative z-10 min-h-0">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <Text as="h2" variant="heading2" weight="semibold" className="text-slate-900">
            How to Send Bulk SMS in Nepal?
          </Text>
        </div>

        {/* Tab Navigation Pill */}
        <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Dynamic Subtitle */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Text variant="paragraphMedium" className="leading-relaxed text-[#111827]">
            {getSubtitle()}
          </Text>
        </div>

        {/* Tab Content */}
        <div className="min-h-0 pb-8">
          {activeTab === "upload" && (
            <UploadContactsTab isUploading={isUploading} onUpload={handleUploadInteraction} />
          )}

          {activeTab === "compose" && (
            <ComposeMessageTab
              message={message}
              isNepali={isNepali}
              selectedTemplate={selectedTemplate}
              isSending={isSending}
              onMessageChange={handleMessageChange}
              onToggleNepali={handleToggleNepali}
              onSelectTemplate={handleSelectTemplate}
              onSend={handleSendMessage}
            />
          )}

          {activeTab === "sent" && <SentTab message={message} />}
        </div>
      </Container>
    </section>
  );
}
