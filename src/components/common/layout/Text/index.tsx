import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("text-foreground font-sans", {
  variants: {
    variant: {
      // Responsive: base = mobile (two steps down the scale), md = tablet
      // (one step down), lg = the desktop values from the sheet.
      displayLarge:
        "text-[40px] leading-12 tracking-[-0.02em] md:text-[44px] md:leading-12 lg:text-[52px] lg:leading-14 2xl:text-[56px] 2xl:leading-16",
      displayMedium:
        "text-[36px] leading-11 tracking-[-0.02em] md:text-[40px] md:leading-12 lg:text-[44px] lg:leading-12 2xl:text-[52px] 2xl:leading-14",
      displaySmall:
        "text-[32px] leading-10 font-semibold! tracking-[-0.02em] md:text-[36px] md:leading-11 lg:text-[40px] lg:leading-12 2xl:text-[44px] 2xl:leading-12",
      h1: "font-bricolage! text-[32px] leading-9 font-bold! tracking-[-0.02em] md:text-[32px] md:leading-10 lg:text-[50px] lg:leading-11 2xl:leading-12",
      heading1:
        "font-bricolage! text-[32px] leading-9 font-bold! tracking-tighter md:text-[32px] md:leading-10 lg:text-[40px] lg:leading-11 2xl:leading-12",
      heading2:
        "text-[24px] leading-8 tracking-[-0.02em] md:text-[28px] md:leading-9 lg:text-[36px] lg:leading-10 2xl:leading-11",
      heading3:
        "text-[20px] leading-7 tracking-[-0.02em] md:text-[24px] md:leading-8 lg:text-[28px] lg:leading-9 2xl:text-[32px] 2xl:leading-10",
      heading4:
        "text-[20px] leading-7 tracking-[-0.02em] md:text-[22px] md:leading-8 lg:text-[24px] lg:leading-9 2xl:text-[28px] 2xl:leading-9",

      subHeading: "text-[18px] leading-7 md:text-[20px]",

      // Paragraphs: subtle step-down on mobile, sheet values from md up
      paragraphXXLarge:
        "text-[20px] leading-7 md:text-[22px] md:leading-7 lg:text-[22px] lg:leading-8 2xl:text-[24px] 2xl:leading-7",
      paragraphXLarge:
        "text-[18px] leading-7 md:text-[20px] md:leading-7 lg:text-[20px] lg:leading-8 2xl:text-[22px] 2xl:leading-7",
      paragraphLarge:
        "text-[16px] leading-6 md:text-[18px] md:leading-6.5 lg:text-[18px] lg:leading-7 2xl:text-[20px] 2xl:leading-7",
      paragraphMedium:
        "text-[16px] leading-5 md:text-[16px] md:leading-5.5 lg:text-[16px] lg:leading-6 2xl:text-[18px] 2xl:leading-6.5",
      paragraphSmall:
        "text-[14px] leading-5 md:text-[14px] md:leading-5 lg:text-[14px] lg:leading-5 2xl:text-[16px] 2xl:leading-5.5",
      paragraphXSmall:
        "text-[12px] leading-4 md:text-[12px] md:leading-4 lg:text-[12px] lg:leading-5 2xl:text-[14px] 2xl:leading-5",

      // Labels: usually kept small/stable, but stepped for consistency
      labelLarge:
        "text-[14px] leading-4 md:text-[15px] md:leading-4.5 lg:text-[16px] lg:leading-4.5 2xl:text-[18px] 2xl:leading-5",
      labelMedium:
        "text-[13px] leading-4 md:text-[13px] md:leading-4 lg:text-[14px] lg:leading-4 2xl:text-[16px] 2xl:leading-4.5",
      labelSmall:
        "text-[11px] leading-3.5 md:text-[11px] md:leading-3.5 lg:text-[12px] lg:leading-4 2xl:text-[14px] 2xl:leading-4",
      labelXSmall:
        "text-[10px] leading-3.5 md:text-[10px] md:leading-3.5 lg:text-[10px] lg:leading-3.5 2xl:text-[12px] 2xl:leading-4",

      overline:
        "text-[13px] leading-5 tracking-wide uppercase lg:text-[14px] 2xl:text-[16px] 2xl:leading-5",
      overlineSmall:
        "text-[11px] leading-4 tracking-wide uppercase lg:text-[12px] 2xl:text-[14px] 2xl:leading-4.5",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    color: {
      default: "",
      brand: "text-primary",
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
  extends Omit<React.HTMLAttributes<HTMLElement>, "color">, VariantProps<typeof textVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "label";
  /** Only meaningful with `as="label"`; ties the label to a form control. */
  htmlFor?: string;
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
    <Component className={cn(textVariants({ variant, weight, color }), className)} {...props} />
  );
}
