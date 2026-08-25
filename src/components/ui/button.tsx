import * as React from "react";
import Link from "next/link";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import Icon from "@/components/common/icon";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // ... (keep the base styles the same)
  "group/button focus-visible:border-ring focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 inline-flex shrink-0 items-center justify-center rounded-[7px] border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all duration-300 ease-in-out outline-none select-none focus-visible:ring-2 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "text-primary-foreground-nestsms bg-primary-nestsms hover:bg-primary-nestsms/90 shadow-[0px_2px_6px_0px_#1018280F]",
        rounded:
          "bg-primary-nestsms hover:bg-primary-nestsms/90 text-white shadow-[0px_2px_6px_0px_#1018280F]",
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
        default:
          "h-10 gap-1.5 px-[clamp(1rem,3vw,1.25rem)] text-[clamp(0.875rem,1.5vw,1rem)] leading-none",
        xs: "h-5 gap-1 px-2 text-[0.625rem] leading-none [&_svg:not([class*='size-'])]:size-2.5",
        sm: "h-7 gap-1 px-2.5 text-xs leading-none [&_svg:not([class*='size-'])]:size-3",
        md: "h-9 gap-2 px-4 text-sm leading-none [&_svg:not([class*='size-'])]:size-4",
        lg: "h-11 gap-2 px-6 text-base leading-none [&_svg:not([class*='size-'])]:size-5",
        icon: "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-xs": "size-5 [&_svg:not([class*='size-'])]:size-2.5",
        "icon-sm": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-lg": "size-8 [&_svg:not([class*='size-'])]:size-4",
      },
    },

    // Pill radius = height ÷ 2, auto-applied only when variant+size match (can't live in variant or size alone)
    compoundVariants: [
      { variant: "rounded", size: "default", class: "rounded-[20px]" },
      { variant: "rounded", size: "xs", class: "rounded-[10px]" },
      { variant: "rounded", size: "sm", class: "rounded-[14px]" },
      { variant: "rounded", size: "md", class: "rounded-[18px]" },
      { variant: "rounded", size: "lg", class: "rounded-[22px]" },
      { variant: "rounded", size: "icon", class: "rounded-[14px]" },
      { variant: "rounded", size: "icon-xs", class: "rounded-[10px]" },
      { variant: "rounded", size: "icon-sm", class: "rounded-[12px]" },
      { variant: "rounded", size: "icon-lg", class: "rounded-[16px]" },
    ],

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// Icon pixel size per button size — kept in sync with the `size-*` fallback
// classes in buttonVariants above (e.g. default: 16px === size-4).
const defaultIconSize: Record<string, number> = {
  default: 16,
  sm: 12,
  xs: 10,
  lg: 20,
  icon: 14,
  "icon-xs": 10,
  "icon-sm": 12,
  "icon-lg": 16,
};

// Gap between icon and label, scaled per size so compact buttons (xs/sm)
// get tighter spacing and lg gets more breathing room.
const contentGap: Record<string, string> = {
  default: "gap-1.5",
  sm: "gap-1",
  xs: "gap-1",
  lg: "gap-2",
  icon: "gap-1",
  "icon-xs": "gap-1",
  "icon-sm": "gap-1",
  "icon-lg": "gap-1",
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

  const resolvedSize = size ?? "default";
  const IconSize = iconSize ?? defaultIconSize[resolvedSize] ?? 14;

  const iconElement = icon ? (
    <Icon name={icon} strokeWidth={iconStrokeWidth} size={IconSize} />
  ) : null;

  // Icon + label are grouped into one flex wrapper so there's a single,
  // predictable gap between them (button-level `gap-*` only matters when
  // there's more than one direct child, which isn't the case here).
  const content = icon ? (
    <span
      className={cn(
        "inline-flex items-center",
        contentGap[resolvedSize] ?? "gap-1.5"
      )}
    >
      {iconPosition === "start" && iconElement}
      {children}
      {iconPosition === "end" && iconElement}
    </span>
  ) : (
    children
  );

  // href renders a plain styled <a> via next/link instead of going through
  // ButtonPrimitive, since links keep their own semantics. This means
  // href-buttons and action-buttons are different DOM elements — button-only
  // attributes (e.g. `type="submit"`) won't apply on this branch.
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
