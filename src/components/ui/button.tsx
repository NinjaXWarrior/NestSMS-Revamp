import * as React from "react";
import Link from "next/link";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import Icon from "@/components/common/icon";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button focus-visible:border-ring focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 inline-flex shrink-0 items-center justify-center rounded-[7px] border border-transparent bg-clip-padding text-xs/relaxed font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-2 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "text-primary-foreground bg-[#0055FF] shadow-[0px_2px_6px_0px_#1018280F] hover:bg-[#0055FF]/90",
        rounded:
          "bg-foreground hover:bg-foreground/90 rounded-full text-white shadow-[0px_2px_6px_0px_#1018280F]",
        outline:
          "border-border hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:bg-input/30",
        secondary:
          "bg-secondary text-secondary-foreground aria-expanded:bg-secondary aria-expanded:text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        // Height comes from padding + line-height, not a fixed h-* — a fixed
        // height would fight the py values below. Padding is uniform on both
        // sides regardless of icon presence/position — icon+label are grouped
        // into one inner flex wrapper (see `content` below), so the gap
        // between them is controlled purely by that wrapper's gap.
        default:
          "gap-1.5 px-[20px] py-[14px] text-[16px] leading-[18px] [&_svg:not([class*='size-'])]:size-3.5",
        sm: "gap-1.5 px-[16px] py-[10px] text-[16px] leading-[18px] [&_svg:not([class*='size-'])]:size-3.5",
        xs: "h-5 gap-1 px-2 text-[0.625rem] [&_svg:not([class*='size-'])]:size-2.5",
        lg: "h-8 gap-1 px-2.5 text-xs/relaxed [&_svg:not([class*='size-'])]:size-4",
        icon: "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-xs": "size-5 [&_svg:not([class*='size-'])]:size-2.5",
        "icon-sm": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-lg": "size-8 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// Default icon box size per button size, in px — used only when `iconSize`
// isn't explicitly passed. Keeps existing look-and-feel unchanged.
const defaultIconSize: Record<string, number> = {
  default: 14,
  sm: 14,
  xs: 10,
  lg: 16,
  icon: 14,
  "icon-xs": 10,
  "icon-sm": 12,
  "icon-lg": 16,
};

type ButtonProps = VariantProps<typeof buttonVariants> &
  Omit<ButtonPrimitive.Props, "className"> & {
    className?: string;
    href?: string;
    target?: string;
    icon?: string;
    iconPosition?: "start" | "end";
    iconSize?: number;
    iconStrokeWidth?: number;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  href,
  target,
  icon,
  iconPosition = "start",
  iconSize,
  iconStrokeWidth,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));

  const IconSize = iconSize ?? defaultIconSize[size ?? "default"] ?? 14;

  const iconElement = icon ? (
    <Icon name={icon} strokeWidth={iconStrokeWidth} size={IconSize} />
  ) : null;
  // Icon + label are grouped into ONE flex wrapper so the gap between them
  // is a single, predictable value (gap-1.5) — outer button padding stays
  // identical whether icon is present, absent, start, or end.
  const content = icon ? (
    <span className="inline-flex items-center gap-1.5">
      {iconPosition === "start" && iconElement}
      {children}
      {iconPosition === "end" && iconElement}
    </span>
  ) : (
    children
  );

  // Links keep their own semantics per base-ui's Button docs, so href renders
  // a plain styled <a> instead of going through ButtonPrimitive's render prop.
  if (href) {
    return (
      <Link
        data-slot="button"
        href={href}
        target={target ?? "_self"}
        rel={target && target !== "_self" ? "noopener noreferrer" : undefined}
        className={classes}
        {...(props as Omit<
          React.ComponentProps<typeof Link>,
          "href" | "target" | "className"
        >)}
      >
        {content}
      </Link>
    );
  }

  return (
    <ButtonPrimitive data-slot="button" className={classes} {...props}>
      {content}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
