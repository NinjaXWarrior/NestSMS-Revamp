// app/sms-calculator/SmsCalculatorInteractive.tsx
"use client";

import { useMemo, useState } from "react";
import { Text } from "@/components/common/layout";
import PhoneMockup from "@/components/home/how-it-works/PhoneMockup";
import contentData from "@/constants/sms-calculator-content.json";
import { analyzeSmsMessage } from "@/utils/sms-utils";
import CharacterGrid from "./CharacterGrid";
import MessageComposer from "./MessageComposer";

export default function SmsCalculatorInteractive() {
  const [message, setMessage] = useState<string>(
    contentData.templates[0].content
  );
  const analysis = useMemo(() => analyzeSmsMessage(message), [message]);

  const handleTemplateClick = (content: string) => {
    setMessage(content);
  };

  return (
    <div>
      {/* Calculator Row */}
      <div className="mb-12 flex w-full flex-col items-center justify-center gap-12 lg:flex-row lg:items-end lg:justify-between xl:gap-20">
        <MessageComposer
          message={message}
          onMessageChange={setMessage}
          onTemplateClick={handleTemplateClick}
          analysis={analysis}
        />

        {/* Right Box: Phone Preview (reuse PhoneMockup) */}
        <div className="flex flex-col items-center lg:col-span-4 xl:min-w-[30%]">
          <Text
            variant="heading4"
            weight="bold"
            className="mb-4 text-slate-900"
          >
            Preview
          </Text>
          <PhoneMockup message={message} />
        </div>
      </div>

      {/* Detailed View Section */}
      <div className="mb-16">
        <Text
          as="h3"
          variant="heading3"
          weight="bold"
          className="mb-6 text-slate-900"
        >
          Detailed view
        </Text>

        <CharacterGrid analyzed={analysis.analyzed} />

        {/* Grid Legend */}
        <div className="mt-6 flex flex-wrap gap-6 px-2">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-slate-100 ring-1 ring-slate-200" />
            <Text variant="labelMedium" className="text-slate-600">
              Standard character supported in basic GSM (1 character)
            </Text>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-blue-200" />
            <Text variant="labelMedium" className="text-slate-600">
              Special extension character that takes up 2 spaces
            </Text>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-yellow-200" />
            <Text variant="labelMedium" className="text-slate-600">
              Non-GSM character that forces the whole message to Unicode
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}
