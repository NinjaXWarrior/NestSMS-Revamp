import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("text-foreground font-sans", {
  variants: {
    variant: {
      // Responsive: base = mobile (two steps down the scale), md = tablet
      // (one step down), lg = the desktop values from the sheet.
      displayLarge:
        "text-[40px] leading-12 tracking-[-0.02em] md:text-[44px] md:leading-12 lg:text-[52px] lg:leading-14",
      displaySmall:
        "text-[36px] leading-11 tracking-[-0.02em] md:text-[40px] md:leading-12 lg:text-[44px] lg:leading-12",
      heading1:
        "text-[32px] leading-10 tracking-[-0.02em] md:text-[36px] md:leading-11 lg:text-[40px] lg:leading-12",
      heading2:
        "text-[28px] leading-9 tracking-[-0.02em] md:text-[32px] md:leading-10 lg:text-[36px] lg:leading-11",
      heading3:
        "text-[24px] leading-8 tracking-[-0.02em] md:text-[28px] md:leading-9 lg:text-[32px] lg:leading-10",
      heading4:
        "text-[20px] leading-7 tracking-[-0.02em] md:text-[24px] md:leading-8 lg:text-[28px] lg:leading-9",
      paragraphLarge: "text-[18px] leading-7",
      paragraphMedium: "text-[16px] leading-6",
      paragraphSmall: "text-[14px] leading-5",
      paragraphXSmall: "text-[12px] leading-5",
      labelLarge: "text-[16px] leading-4.5",
      labelMedium: "text-[14px] leading-4",
      labelSmall: "text-[12px] leading-4",
      labelXSmall: "text-[10px] leading-3.5",
      overline: "text-[14px] leading-5 tracking-wide uppercase",
      overlineSmall: "text-[12px] leading-4 tracking-wide uppercase",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    color: {
      default: "",
      brand: "text-blue-600",
      muted: "text-muted-foreground",
      error: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "paragraphMedium",
    weight: "regular",
    color: "default",
  },
});

export interface TextProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "color">,
    VariantProps<typeof textVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
}

export default function Text({
  className,
  variant,
  weight,
  color,
  as: Component = "p",
  ...props
}: TextProps) {
  return (
    <Component
      className={cn(textVariants({ variant, weight, color }), className)}
      {...props}
    />
  );
}
