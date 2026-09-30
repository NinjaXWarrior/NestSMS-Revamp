import {
  BadgeCheck,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CheckCheck,
  ClipboardCheck,
  Copy,
  FileCode2,
  FileText,
  Gauge,
  Grid2X2,
  Languages,
  LockKeyhole,
  MailCheck,
  MessageSquareLock,
  MessageSquareOff,
  Presentation,
  Send,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Tags,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Text } from "@/components/common/layout";
import type { SubFeature } from "../types";

interface FeatureCardProps {
  feature: SubFeature;
}

const FEATURE_ICONS: Record<string, LucideIcon> = {
  "akar-icons:arrow-shuffle": Shuffle,
  "bi:clipboard-check": ClipboardCheck,
  "bi:graph-up": TrendingUp,
  "carbon:meter-alt": Gauge,
  "circum:grid-4-2": Grid2X2,
  "codicon:file-text": FileText,
  "garden:check-double-stroke-16": CheckCheck,
  "griddy-icons:shield-check": ShieldCheck,
  "griddy-icons:tune-horizontal": SlidersHorizontal,
  "heroicons:calendar-days": CalendarDays,
  "hugeicons:chat-secure-01": MessageSquareLock,
  "hugeicons:file-code-corner": FileCode2,
  "hugeicons:tags": Tags,
  "lineicons:shield-2-check": ShieldCheck,
  "lucide:shield-lock": LockKeyhole,
  "material-symbols-light:folder-copy-outline": Copy,
  "mdi:email-check-outline": MailCheck,
  "octicon:zap-24": Zap,
  "reicon:paper-plane": Send,
  "streamline-flex:white-board": Presentation,
  "streamline-ultimate:messages-bubble-disable": MessageSquareOff,
  "system-uicons:graph-bar": ChartNoAxesColumnIncreasing,
  "uil:english-to-chinese": Languages,
  "vadivam:badge-check": BadgeCheck,
};

export function FeatureCard({ feature }: FeatureCardProps) {
  const FeatureIcon = FEATURE_ICONS[feature.icon] ?? BadgeCheck;

  return (
    <div className="flex flex-col gap-3 border-t border-[#E5E7EB]/60 pt-6">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-[3px] border border-slate-200 bg-white text-slate-600 lg:size-8">
          <FeatureIcon className="size-5" aria-hidden="true" />
        </div>
        <Text
          variant="heading4"
          as="h3"
          weight="semibold"
          className="text-lg! font-semibold text-[#1F2937] lg:text-xl!"
        >
          {feature.title}
        </Text>
      </div>
      <Text variant="paragraphSmall" className="text-base! leading-relaxed text-[#374151]">
        {feature.description}
      </Text>
    </div>
  );
}
