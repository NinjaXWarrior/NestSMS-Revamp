"use client";

import React from "react";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { MESSAGE_TEMPLATES } from "./constants";
import PhoneMockup from "./PhoneMockup";

interface ComposeMessageTabProps {
  message: string;
  isNepali: boolean;
  selectedTemplate: string;
  isSending: boolean;
  onMessageChange: (value: string) => void;
  onToggleNepali: (checked: boolean) => void;
  onSelectTemplate: (templateId: string) => void;
  onSend: () => void;
}

const ComposeMessageTab = ({
  message,
  isNepali,
  selectedTemplate,
  isSending,
  onMessageChange,
  onToggleNepali,
  onSelectTemplate,
  onSend,
}: ComposeMessageTabProps) => {
  return (
    <div className="animate-fadeIn mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
      {/* Left Box: Form Control */}
      <div className="rounded-xl bg-white p-6 ring-black/5 sm:p-8 lg:col-span-7">
        <div className="mb-4 flex items-center justify-between">
          <Text
            as="h3"
            variant="heading4"
            weight="medium"
            className="text-slate-900"
          >
            Message
          </Text>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={isNepali}
              onChange={e => onToggleNepali(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <Text
              variant="paragraphSmall"
              className="text-slate-700 select-none"
            >
              Type in Nepali
            </Text>
          </label>
        </div>

        {/* Textarea Editor */}
        <div className="rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
          <textarea
            rows={8}
            value={message}
            onChange={e => onMessageChange(e.target.value)}
            placeholder="Enter your message here..."
            className="w-full resize-none rounded-t-xl p-4 text-slate-800 focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-3 text-xs text-slate-500">
            <span>Characters: {message.length}/918</span>
            <span>SMS Segments: 1/10</span>
            <span>Encoding: {isNepali ? "Unicode" : "GSM7"}</span>
            <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-800">
              SMS Segments: 1/6
            </span>
          </div>
        </div>

        {/* Template Selector */}
        <div className="mt-8">
          <Text
            variant="labelLarge"
            weight="bold"
            className="mb-3 text-slate-900"
          >
            Choose a template
          </Text>
          <div className="flex flex-wrap gap-3">
            {MESSAGE_TEMPLATES.map((tpl, idx) => {
              const isSelected = selectedTemplate === tpl.id;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectTemplate(tpl.id)}
                  className={cn(
                    "rounded-lg border px-4 py-2.5 text-left transition-all",
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/40 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  )}
                >
                  <Text variant="paragraphSmall" weight="medium">
                    {tpl.label}
                  </Text>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit CTA */}
        <div className="mt-8">
          <button
            type="button"
            onClick={onSend}
            disabled={isSending}
            className="flex items-center gap-2 rounded-lg bg-[#0055FF] px-6 py-4 text-white transition-colors hover:bg-blue-600 focus:outline-none"
          >
            <Text
              variant="labelMedium"
              weight="semibold"
              className="text-white"
            >
              {isSending ? "Sending..." : "Send SMS"}
            </Text>
            <Icon name="lucide:arrow-right" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Right Box: Live Preview Mockup */}
      <div className="flex flex-col items-center lg:col-span-5">
        <Text variant="heading4" weight="bold" className="mb-4 text-slate-900">
          Preview
        </Text>
        <PhoneMockup message={message} />
      </div>
    </div>
  );
};

export default React.memo(ComposeMessageTab);
