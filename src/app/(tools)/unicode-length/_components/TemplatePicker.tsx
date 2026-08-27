import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { SMS_TEMPLATES } from "@/constants/sms-tools";
import { cn } from "@/lib/utils";

interface TemplatePickerProps {
  activeTemplateId: string | null;
  onSelect: (body: string, templateId: string) => void;
}

/** The starter-message chips beneath the message box. */
export default function TemplatePicker({
  activeTemplateId,
  onSelect,
}: TemplatePickerProps) {
  return (
    <FlexColumn className="gap-3">
      <Text variant="labelMedium" weight="semibold" className="text-slate-900">
        Choose a template
      </Text>
      <FlexRow className="flex-wrap gap-2">
        {SMS_TEMPLATES.map(template => (
          <button
            key={template.id}
            type="button"
            aria-pressed={activeTemplateId === template.id}
            onClick={() => onSelect(template.body, template.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              "focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none",
              activeTemplateId === template.id
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            )}
          >
            {template.label}
          </button>
        ))}
      </FlexRow>
    </FlexColumn>
  );
}
