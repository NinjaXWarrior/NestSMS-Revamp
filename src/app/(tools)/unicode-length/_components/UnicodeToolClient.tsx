"use client";

import { useState } from "react";
import { SMS_TEMPLATES } from "@/constants/sms-tools";
import CharacterGrid from "./CharacterGrid";
import UnicodeChecker from "./UnicodeChecker";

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
