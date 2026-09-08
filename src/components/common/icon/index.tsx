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
// const icons = {
//   "lucide:alert-triangle": alertTriangle,
//   "lucide:arrow-right": arrowRight,
//   "lucide:arrow-right-left": arrowRightLeft,
//   "lucide:bar-chart-3": barChart3,
//   "lucide:battery-medium": batteryMedium,
//   "lucide:check": check,
//   "lucide:chevron-down": chevronDown,
//   "lucide:chevron-left": chevronLeft,
//   "lucide:chevron-right": chevronRight,
//   "lucide:chevron-up": chevronUp,
//   "lucide:circle-check": circleCheck,
//   "lucide:circle-dollar-sign": circleDollarSign,
//   "lucide:copy": copy,
//   "lucide:code": code,
//   "lucide:file-text": fileText,
//   "lucide:hard-drive": hardDrive,
//   "lucide:help-circle": helpCircle,
//   "lucide:info": info,
//   "lucide:landmark": landmark,
//   "lucide:library": library,
//   "lucide:loader-circle": loaderCircle,
//   "lucide:map": map,
//   "lucide:menu": menu,
//   "lucide:message-square": messageSquare,
//   "lucide:message-square-text": messageSquareText,
//   "lucide:moon": moon,
//   "lucide:paint-roller": paintRoller,
//   "lucide:phone": phone,
//   "lucide:play": play,
//   "lucide:quote": quote,
//   "lucide:redo": redo,
//   "lucide:search": search,
//   "lucide:signal": signal,
//   "lucide:sparkles": sparkles,
//   "lucide:star": star,
//   "lucide:sun": sun,
//   "lucide:undo": undo,
//   "lucide:upload": upload,
//   "lucide:user-round": userRound,
//   "lucide:video": video,
//   "lucide:wifi": wifi,
//   "lucide:x": x,
//   "lucide:zap": zap,
// } as const satisfies Record<string, IconifyIconData>;

// export type IconName = keyof typeof icons;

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
  // const iconData = icons[name as IconName];

  // if (!iconData && process.env.NODE_ENV !== "production") {
  //   console.warn(
  //     `Icon: "${name}" not in the pre-bundled icons map — falling back to Iconify's runtime API. ` +
  //       `Add it to src/components/common/icon/index.tsx to bundle it and avoid the network fetch.`,
  //   );
  // }

  return (
    <span
      role="presentation"
      className="icon-root flex h-fit items-center"
      onClick={onClick}
      style={{ "--icon-stroke-width": strokeWidth } as React.CSSProperties}
      {...rest}
    >
      <IconifyIcon
        icon={name}
        width={size}
        height={size}
        className={cn("select-none", className)}
        style={fill ? { color: fill } : undefined}
      />
    </span>
  );
}
