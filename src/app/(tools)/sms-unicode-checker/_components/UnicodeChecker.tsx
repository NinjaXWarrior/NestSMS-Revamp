"use client";

import Label from "@/components/common/Label";
import { Flex, FlexColumn, Text } from "@/components/common/layout";
import PhoneMockup from "@/components/home/how-it-works/PhoneMockup";
import { Checkbox } from "@/components/ui/checkbox";
import { UNICODE_CHECKER_PLACEHOLDER } from "@/constants/sms-tools";
import { analyzeMessage } from "@/lib/sms/encoding";
import { TEXTAREA_SCROLL_CLASSES } from "@/lib/utils";
import EncodingStats from "./EncodingStats";
import TemplatePicker from "./TemplatePicker";

interface UnicodeCheckerProps {
  message: string;
  onMessageChange: (newMessage: string, event?: React.ChangeEvent<HTMLTextAreaElement>) => void;
  activeTemplateId: string | null;
  onTemplateSelect: (body: string, templateId: string) => void;
  typeInNepali: boolean;
  onTypeInNepaliChange: (checked: boolean) => void;
}

export default function UnicodeChecker({
  message,
  onMessageChange,
  activeTemplateId,
  onTemplateSelect,
  typeInNepali,
  onTypeInNepaliChange,
}: UnicodeCheckerProps) {
  const analysis = analyzeMessage(message);

  return (
    <div className="grid items-end gap-8 py-6 pb-16! backdrop-blur-sm lg:grid-cols-[1fr_auto] lg:gap-12 lg:p-8 lg:py-0 lg:pb-0!">
      <FlexColumn className="gap-6 rounded-xl border! border-slate-200 bg-white/80 px-4 py-6 sm:px-6 md:rounded-2xl md:px-8 lg:min-h-125">
        <FlexColumn className="gap-2">
          <Flex className="mb-1 items-center justify-between">
            <Text
              as="label"
              htmlFor="sms-message"
              variant="labelLarge"
              weight="semibold"
              className="text-slate-900 uppercase"
            >
              Message
            </Text>
            <Flex className="cursor-pointer items-center gap-2 lg:gap-4">
              <Checkbox
                id="type-in-nepali"
                name=""
                className={"size-5"}
                checked={typeInNepali}
                onCheckedChange={(checked) => onTypeInNepaliChange(!!checked)}
              />
              <Label htmlFor={"type-in-nepali"}>Type in Nepali</Label>
            </Flex>
          </Flex>
          <div className="rounded-xl border border-slate-200 bg-white">
            <textarea
              id="sms-message"
              value={message}
              onChange={(event) => onMessageChange(event.target.value, event)}
              placeholder={UNICODE_CHECKER_PLACEHOLDER}
              className={`h-64 w-full touch-pan-y resize-y scrollbar-none rounded-t-2xl p-4 ${TEXTAREA_SCROLL_CLASSES} text-slate-800 ring-0! outline-0! [-ms-overflow-style:none] placeholder:text-slate-400 [&::-webkit-scrollbar]:hidden`}
            />
            <EncodingStats analysis={analysis} />
          </div>
        </FlexColumn>

        <TemplatePicker activeTemplateId={activeTemplateId} onSelect={onTemplateSelect} />
      </FlexColumn>

      <FlexColumn className="items-center gap-3">
        <Text
          variant="labelMedium"
          weight="semibold"
          className="mb-2 text-[#1F2937] sm:text-2xl! sm:font-bold"
        >
          Preview
        </Text>
        <PhoneMockup iphoneFrame shadow message={message} className="shrink-0" />
      </FlexColumn>
    </div>
  );
}
