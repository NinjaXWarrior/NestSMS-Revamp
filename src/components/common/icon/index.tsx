import alertTriangle from "@iconify-icons/lucide/alert-triangle";
import arrowRight from "@iconify-icons/lucide/arrow-right";
import arrowRightLeft from "@iconify-icons/lucide/arrow-right-left";
import barChart3 from "@iconify-icons/lucide/bar-chart-3";
import batteryMedium from "@iconify-icons/lucide/battery-medium";
import check from "@iconify-icons/lucide/check";
import chevronDown from "@iconify-icons/lucide/chevron-down";
import chevronLeft from "@iconify-icons/lucide/chevron-left";
import chevronRight from "@iconify-icons/lucide/chevron-right";
import chevronUp from "@iconify-icons/lucide/chevron-up";
import circleCheck from "@iconify-icons/lucide/circle-check";
import circleDollarSign from "@iconify-icons/lucide/circle-dollar-sign";
import code from "@iconify-icons/lucide/code";
import copy from "@iconify-icons/lucide/copy";
import fileText from "@iconify-icons/lucide/file-text";
import hardDrive from "@iconify-icons/lucide/hard-drive";
import helpCircle from "@iconify-icons/lucide/help-circle";
import info from "@iconify-icons/lucide/info";
import landmark from "@iconify-icons/lucide/landmark";
import library from "@iconify-icons/lucide/library";
import loaderCircle from "@iconify-icons/lucide/loader-circle";
import map from "@iconify-icons/lucide/map";
import menu from "@iconify-icons/lucide/menu";
import messageSquare from "@iconify-icons/lucide/message-square";
import messageSquareText from "@iconify-icons/lucide/message-square-text";
import moon from "@iconify-icons/lucide/moon";
import paintRoller from "@iconify-icons/lucide/paint-roller";
import phone from "@iconify-icons/lucide/phone";
import play from "@iconify-icons/lucide/play";
import quote from "@iconify-icons/lucide/quote";
import redo from "@iconify-icons/lucide/redo";
import search from "@iconify-icons/lucide/search";
import signal from "@iconify-icons/lucide/signal";
import sparkles from "@iconify-icons/lucide/sparkles";
import star from "@iconify-icons/lucide/star";
import sun from "@iconify-icons/lucide/sun";
import undo from "@iconify-icons/lucide/undo";
import upload from "@iconify-icons/lucide/upload";
import userRound from "@iconify-icons/lucide/user-round";
import video from "@iconify-icons/lucide/video";
import wifi from "@iconify-icons/lucide/wifi";
import x from "@iconify-icons/lucide/x";
import zap from "@iconify-icons/lucide/zap";
import { Icon as IconifyIcon, type IconifyIcon as IconifyIconData } from "@iconify/react";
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
  "lucide:alert-triangle": alertTriangle,
  "lucide:arrow-right": arrowRight,
  "lucide:arrow-right-left": arrowRightLeft,
  "lucide:bar-chart-3": barChart3,
  "lucide:battery-medium": batteryMedium,
  "lucide:check": check,
  "lucide:chevron-down": chevronDown,
  "lucide:chevron-left": chevronLeft,
  "lucide:chevron-right": chevronRight,
  "lucide:chevron-up": chevronUp,
  "lucide:circle-check": circleCheck,
  "lucide:circle-dollar-sign": circleDollarSign,
  "lucide:copy": copy,
  "lucide:code": code,
  "lucide:file-text": fileText,
  "lucide:hard-drive": hardDrive,
  "lucide:help-circle": helpCircle,
  "lucide:info": info,
  "lucide:landmark": landmark,
  "lucide:library": library,
  "lucide:loader-circle": loaderCircle,
  "lucide:map": map,
  "lucide:menu": menu,
  "lucide:message-square": messageSquare,
  "lucide:message-square-text": messageSquareText,
  "lucide:moon": moon,
  "lucide:paint-roller": paintRoller,
  "lucide:phone": phone,
  "lucide:play": play,
  "lucide:quote": quote,
  "lucide:redo": redo,
  "lucide:search": search,
  "lucide:signal": signal,
  "lucide:sparkles": sparkles,
  "lucide:star": star,
  "lucide:sun": sun,
  "lucide:undo": undo,
  "lucide:upload": upload,
  "lucide:user-round": userRound,
  "lucide:video": video,
  "lucide:wifi": wifi,
  "lucide:x": x,
  "lucide:zap": zap,
} as const satisfies Record<string, IconifyIconData>;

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
  const iconData = icons[name as IconName];

  if (!iconData && process.env.NODE_ENV !== "production") {
    console.warn(
      `Icon: "${name}" not in the pre-bundled icons map — falling back to Iconify's runtime API. ` +
        `Add it to src/components/common/icon/index.tsx to bundle it and avoid the network fetch.`,
    );
  }

  return (
    <span
      role="presentation"
      className="icon-root flex h-fit items-center"
      onClick={onClick}
      style={{ "--icon-stroke-width": strokeWidth } as React.CSSProperties}
      {...rest}
    >
      <IconifyIcon
        icon={iconData ?? name}
        width={size}
        height={size}
        className={cn("select-none", className)}
        style={fill ? { color: fill } : undefined}
      />
    </span>
  );
}
