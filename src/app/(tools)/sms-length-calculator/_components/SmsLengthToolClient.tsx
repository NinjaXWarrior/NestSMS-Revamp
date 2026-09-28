"use client";

import { useState } from "react";
import { FlexColumn } from "@/components/common/layout";
import {
  DEFAULT_MONTHLY_VOLUME,
  PRICE_PER_SMS_OPTIONS,
  SMS_TEMPLATES,
} from "@/constants/sms-tools";
import { analyzeMessage } from "@/lib/sms/encoding";
import TemplatePicker from "../../sms-unicode-checker/_components/TemplatePicker";
import MessageComposer from "./MessageComposer";
import PreviewDetails from "./PreviewDetails";
import PricePanel from "./PricePanel";

/**
 * Owns every value the length calculator reads. The message drives both the
 * counters and the price, so the state has to sit above all three panels.
 */
export default function SmsLengthToolClient() {
  const [message, setMessage] = useState(SMS_TEMPLATES[0].body);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(SMS_TEMPLATES[0].id);
  const [pricePerSms, setPricePerSms] = useState(PRICE_PER_SMS_OPTIONS[0]);
  const [monthlyVolume, setMonthlyVolume] = useState(DEFAULT_MONTHLY_VOLUME);

  const analysis = analyzeMessage(message);

  return (
    <FlexColumn className="gap-12">
      <div className="relative z-10 grid gap-6 rounded-[10px] bg-white/80 backdrop-blur-sm md:rounded-3xl lg:grid-cols-[minmax(0,1fr)_400px]">
        <FlexColumn className="gap-8 p-4 pr-6! sm:p-6 2xl:p-8">
          <MessageComposer
            message={message}
            onMessageChange={(newMessage) => {
              setMessage(newMessage);
              setActiveTemplateId(null);
            }}
            analysis={analysis}
          />
          <TemplatePicker
            activeTemplateId={activeTemplateId}
            onSelect={(body, templateId) => {
              setMessage(body);
              setActiveTemplateId(templateId);
            }}
          />
        </FlexColumn>

        <PricePanel
          pricePerSms={pricePerSms}
          onPriceChange={setPricePerSms}
          monthlyVolume={monthlyVolume}
          onVolumeChange={setMonthlyVolume}
          segments={analysis.segments}
        />
      </div>

      <PreviewDetails message={message} />
    </FlexColumn>
  );
}
