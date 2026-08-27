"use client";

import React from "react";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { MESSAGE_TEMPLATES } from "@/constants/home";
import { cn, TEXTAREA_SCROLL_CLASSES } from "@/lib/utils";
import { ComposeMessageTabProps } from "@/types/home";
import PhoneMockup from "./PhoneMockup";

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
    <section className="animate-fadeIn mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
      {/* Left Box: Form Control */}
      <div className="rounded-xl bg-white p-6 ring-black/5 sm:p-8 lg:col-span-7">
        <FlexRow className="mb-4 items-center justify-between">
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
        </FlexRow>

        {/* Textarea Editor */}
        <div className="rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
          <textarea
            rows={8}
            value={message}
            onChange={e => onMessageChange(e.target.value)}
            placeholder="Enter your message here..."
            className={`w-full touch-pan-y resize-none rounded-t-xl ${TEXTAREA_SCROLL_CLASSES} p-4 text-slate-800 focus:outline-none`}
          />
          <FlexRow className="flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-3 text-xs text-slate-500">
            <span>Characters: {message.length}/918</span>
            <span>SMS Segments: 1/10</span>
            <span>Encoding: {isNepali ? "Unicode" : "GSM7"}</span>
            <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-800">
              SMS Segments: 1/6
            </span>
          </FlexRow>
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
          <FlexRow className="flex-wrap gap-3">
            {MESSAGE_TEMPLATES.map(tpl => {
              const isSelected = selectedTemplate === tpl.id;
              return (
                <button
                  key={tpl.id}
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
          </FlexRow>
        </div>

        {/* Submit CTA */}
        <div className="mt-8">
          <button
            type="button"
            onClick={onSend}
            disabled={isSending}
            className="bg-primary-nestsms flex items-center gap-2 rounded-lg px-6 py-4 text-white transition-colors hover:bg-blue-600 focus:outline-none"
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
      <FlexColumn className="items-center lg:col-span-5">
        <Text variant="heading4" weight="bold" className="mb-4 text-slate-900">
          Preview
        </Text>
        <PhoneMockup message={message} />
      </FlexColumn>
    </section>
  );
};

export default React.memo(ComposeMessageTab);
