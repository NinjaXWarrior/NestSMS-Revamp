"use client";

import { useCallback, useState } from "react";
import { Container, Text } from "@/components/common/layout";
import { MESSAGE_TEMPLATES } from "@/constants/home";
import { WorkflowTab } from "@/types/home";
import ComposeMessageTab from "./ComposeMessageTab";
import SentTab from "./SentTab";
import TabNavigation from "./TabNavigation";
import UploadContactsTab from "./UploadContactsTab";

export default function HowItWorksWorkflow() {
  const [activeTab, setActiveTab] = useState<WorkflowTab>("upload");
  const [selectedTemplate, setSelectedTemplate] =
    useState<string>("order-confirmation");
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
    }, 600);
  }, []);

  // Step 2: Select template
  const handleSelectTemplate = useCallback((templateId: string) => {
    setSelectedTemplate(templateId);
    const found = MESSAGE_TEMPLATES.find(t => t.id === templateId);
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e3eeff] via-[#edf4ff] to-[#f7faff] py-16 md:py-24">
      {/* Background Soft Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-lg bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-0 h-[300px] w-full bg-gradient-to-r from-teal-200/20 via-pink-200/20 to-indigo-200/20 blur-2xl" />

      <Container className="relative z-10">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <Text
            as="h2"
            variant="displaySmall"
            weight="bold"
            className="text-slate-900"
          >
            How to Send Bulk SMS in Nepal?
          </Text>
        </div>

        {/* Tab Navigation Pill */}
        <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Dynamic Subtitle */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Text
            variant="paragraphMedium"
            className="leading-relaxed text-[#111827]"
          >
            {getSubtitle()}
          </Text>
        </div>

        {/* Tab Content */}
        {activeTab === "upload" && (
          <UploadContactsTab
            isUploading={isUploading}
            onUpload={handleUploadInteraction}
          />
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
      </Container>
    </section>
  );
}
