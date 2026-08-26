"use client";

import { useState } from "react";
import CharacterGrid from "@/components/tools/sms-unicode/CharacterGrid";
import UnicodeChecker from "@/components/tools/sms-unicode/UnicodeChecker";
import { SMS_TEMPLATES } from "@/constants/sms-tools";

export default function UnicodeToolClient() {
  const [message, setMessage] = useState(SMS_TEMPLATES[0].body);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(
    SMS_TEMPLATES[0].id
  );

  const handleTemplateSelect = (body: string, templateId: string) => {
    setMessage(body);
    setActiveTemplateId(templateId);
  };

  const handleMessageChange = (newMessage: string) => {
    setMessage(newMessage);
    setActiveTemplateId(null);
  };

  return (
    <div className="flex flex-col gap-8">
      <UnicodeChecker
        message={message}
        onMessageChange={handleMessageChange}
        activeTemplateId={activeTemplateId}
        onTemplateSelect={handleTemplateSelect}
      />
      <CharacterGrid message={message} />
    </div>
  );
}
