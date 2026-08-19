"use client";

import { Icon as IconifyIcon } from "@iconify/react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Icons that are used frequently and need to render immediately.
 *
 * Instead of asking Iconify to resolve these icons at runtime,
 * we import them directly from lucide-react.
 *
 * This helps avoid a small delay when the icon first appears,
 * especially after a page refresh.
 *
 * The key matches the naming convention already used by Iconify,
 * e.g. "lucide:menu".
 */
const lucideIcons = {
  "lucide:menu": Menu,
  "lucide:x": X,
  "lucide:search": Search,
  "lucide:chevron-down": ChevronDown,
  "lucide:chevron-right": ChevronRight,
  "lucide:arrow-right": ArrowRight,
} as const;

interface IconProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "onClick"
> {
  name: string;
  strokeWidth?: number;
  className?: string;
  size?: number;
  onClick?: () => void;
}

export default function Icon({
  name,
  strokeWidth = 2,
  className,
  onClick,
  size,
  ...rest
}: IconProps) {
  /**
   * Try to find the requested icon in our locally imported
   * Lucide icon collection.
   *
   * `keyof typeof lucideIcons` represents all valid keys:
   *
   * "lucide:menu"
   * | "lucide:x"
   * | "lucide:search"
   * | ...
   *
   * `as` is only a TypeScript type assertion. It does not
   * change the value at runtime.
   *
   * If the icon isn't in `lucideIcons`, this will be `undefined`.
   */
  const LucideIcon = lucideIcons[name as keyof typeof lucideIcons];

  return (
    <span
      role="presentation"
      className="flex h-fit items-center"
      onClick={onClick}
      {...rest}
    >
      {/*
        If the icon exists in our local Lucide collection,
        render the imported React component directly.

        This avoids Iconify's runtime icon resolution.
      */}
      {LucideIcon ? (
        <LucideIcon
          strokeWidth={strokeWidth}
          size={size}
          className={cn("select-none", className)}
        />
      ) : (
        /*
          If the icon isn't one of our locally imported Lucide icons,
          fall back to Iconify.
        */
        <IconifyIcon
          icon={name}
          strokeWidth={strokeWidth}
          width={size}
          height={size}
          className={cn("select-none", className)}
        />
      )}
    </span>
  );
}
