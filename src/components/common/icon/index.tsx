import {
  AlertTriangle,
  ArrowRight,
  ArrowRightLeft,
  BarChart3,
  BatteryMedium,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  CircleDollarSign,
  Code,
  Copy,
  FileText,
  HardDrive,
  HelpCircle,
  Info,
  Landmark,
  Library,
  LoaderCircle,
  Map,
  Menu,
  MessageSquare,
  MessageSquareText,
  Moon,
  PaintRoller,
  Phone,
  Play,
  Quote,
  Redo,
  Search,
  Signal,
  Sparkles,
  Star,
  Sun,
  Undo,
  Upload,
  UserRound,
  Video,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Every icon this app renders, keyed by the `lucide:name` id used at call sites.
 *
 * Adding an icon means adding a line here — that is deliberate. Icons ship in
 * the bundle only if they are imported, so an unlisted name is a build-time
 * decision rather than a runtime fetch.
 *
 * Brand marks (X, Instagram, LinkedIn, Facebook) are not in Lucide and are not
 * here: they are static SVG files under `public/images/shared/social/`,
 * rendered with `next/image`.
 */
const icons = {
  "lucide:alert-triangle": AlertTriangle,
  "lucide:arrow-right": ArrowRight,
  "lucide:arrow-right-left": ArrowRightLeft,
  "lucide:bar-chart-3": BarChart3,
  "lucide:battery-medium": BatteryMedium,
  "lucide:check": Check,
  "lucide:chevron-down": ChevronDown,
  "lucide:chevron-left": ChevronLeft,
  "lucide:chevron-right": ChevronRight,
  "lucide:chevron-up": ChevronUp,
  "lucide:circle-check": CircleCheck,
  "lucide:circle-dollar-sign": CircleDollarSign,
  "lucide:copy": Copy,
  "lucide:code": Code,
  "lucide:file-text": FileText,
  "lucide:hard-drive": HardDrive,
  "lucide:help-circle": HelpCircle,
  "lucide:info": Info,
  "lucide:landmark": Landmark,
  "lucide:library": Library,
  "lucide:loader-circle": LoaderCircle,
  "lucide:map": Map,
  "lucide:menu": Menu,
  "lucide:message-square": MessageSquare,
  "lucide:message-square-text": MessageSquareText,
  "lucide:moon": Moon,
  "lucide:paint-roller": PaintRoller,
  "lucide:phone": Phone,
  "lucide:play": Play,
  "lucide:quote": Quote,
  "lucide:redo": Redo,
  "lucide:search": Search,
  "lucide:signal": Signal,
  "lucide:sparkles": Sparkles,
  "lucide:star": Star,
  "lucide:sun": Sun,
  "lucide:undo": Undo,
  "lucide:upload": Upload,
  "lucide:user-round": UserRound,
  "lucide:video": Video,
  "lucide:wifi": Wifi,
  "lucide:x": X,
  "lucide:zap": Zap,
} as const;

export type IconName = keyof typeof icons;

interface IconProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onClick"> {
  name: string;
  strokeWidth?: number;
  className?: string;
  size?: number;
  /**
   * Only set this for icons meant to read as solid (star ratings, play).
   * Passing it unconditionally would override Lucide's own `fill="none"`
   * default with `undefined`, dropping the attribute and letting SVG's spec
   * default — black — fill every outline icon.
   */
  fill?: string;
  onClick?: () => void;
}

export default function Icon({
  name,
  strokeWidth = 2,
  className,
  onClick,
  size,
  fill,
  ...rest
}: IconProps) {
  const LucideIcon = icons[name as IconName];

  if (!LucideIcon) {
    // A typo'd or unmigrated name renders nothing, which is silent in
    // production. Say so in development instead of leaving a blank gap.
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `Icon: unknown name "${name}". Add it to the icons map in src/components/common/icon/index.tsx.`,
      );
    }
    return null;
  }

  return (
    <span role="presentation" className="flex h-fit items-center" onClick={onClick} {...rest}>
      <LucideIcon
        strokeWidth={strokeWidth}
        size={size}
        className={cn("select-none", className)}
        {...(fill ? { fill } : {})}
      />
    </span>
  );
}
