"use client";

import { Icon as IconifyIcon } from "@iconify/react";
import { cn } from "@/lib/utils";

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
  strokeWidth,
  className,
  onClick,
  size,
  ...rest
}: IconProps) {
  return (
    <span
      role="presentation"
      className={cn("flex h-fit items-center", className)}
      onKeyUp={() => {}}
      onClick={onClick}
      {...rest}
    >
      <IconifyIcon
        icon={name}
        strokeWidth={strokeWidth}
        style={size ? { width: size, height: size } : undefined}
        className={cn(
          "cursor-pointer duration-300 select-none",
          !size && "text-base lg:text-lg",
          className
        )}
      />
    </span>
  );
}
