// app/sms-calculator/MessageComposer.tsx
"use client";

import { Text } from "@/components/common/layout";
import contentData from "@/constants/sms-calculator-content.json";
import { cn } from "@/lib/utils";
import { analyzeSmsMessage } from "@/utils/sms-utils";

interface MessageComposerProps {
  message: string;
  onMessageChange: (value: string) => void;
  onTemplateClick: (content: string) => void;
  analysis: ReturnType<typeof analyzeSmsMessage>; // or define type properly
}

export default function MessageComposer({
  message,
  onMessageChange,
  onTemplateClick,
  analysis,
}: MessageComposerProps) {
  return (
    <div className="flex h-full flex-1 flex-col rounded-3xl bg-white p-6 shadow ring-1 ring-black/5 sm:p-8 lg:col-span-8">
      <div className="mb-4 flex items-center justify-between">
        <Text
          as="h3"
          variant="heading4"
          weight="bold"
          className="text-slate-900"
        >
          Message
        </Text>
        <Text variant="paragraphSmall" className="text-slate-500">
          Type in Nepali
        </Text>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
        <textarea
          rows={10}
          value={message}
          onChange={e => onMessageChange(e.target.value)}
          placeholder="Enter your message here..."
          className="w-full resize-none rounded-t-xl p-4 text-slate-800 focus:outline-none"
        />

        {/* Dynamic Stats Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">
          <span>Characters: {analysis.charCount}</span>
          <span>SMS Segments: {analysis.segments}</span>
          <span
            className={cn(
              "font-semibold",
              analysis.isUnicode ? "text-amber-600" : "text-blue-600"
            )}
          >
            Encoding: {analysis.isUnicode ? "Unicode (UCS-2)" : "GSM-7"}
          </span>
        </div>
      </div>

      <div className="mt-8">
        <Text
          variant="labelLarge"
          weight="bold"
          className="mb-3 text-slate-900"
        >
          Choose a template
        </Text>
        <div className="flex flex-wrap gap-2.5">
          {contentData.templates.map(tpl => (
            <button
              key={tpl.id}
              onClick={() => onTemplateClick(tpl.content)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-slate-700 transition-colors hover:border-[#88D880]/30 hover:bg-[#88D880]/30 focus:bg-[#88D880]/30 focus:ring-2 focus:ring-[#88D880] focus:outline-none"
            >
              <Text variant="labelMedium" weight="medium" className="inherit">
                {tpl.label}
              </Text>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
