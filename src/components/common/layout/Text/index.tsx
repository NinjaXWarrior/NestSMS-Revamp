"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { type Locale } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

// Shipfaster UI type scale (desktop). Weight is a separate axis — the sheet's
// 4 weight columns × every size would otherwise explode into 70+ variants.
// Underline / strikethrough / italic rows are plain Tailwind (`underline`,
// `line-through`, `italic`) via className, not variants.
const textVariants = cva("text-foreground font-sans transition-colors", {
  variants: {
    variant: {
      // Responsive: base = mobile (two steps down the scale), md = tablet
      // (one step down), lg = the desktop values from the sheet.
      displayLarge:
        "text-[40px] leading-[48px] tracking-[-0.02em] md:text-[44px] md:leading-[48px] lg:text-[52px] lg:leading-[56px]",
      displaySmall:
        "text-[36px] leading-[44px] tracking-[-0.02em] md:text-[40px] md:leading-[48px] lg:text-[44px] lg:leading-[48px]",
      heading1:
        "text-[32px] leading-[40px] tracking-[-0.02em] md:text-[36px] md:leading-[44px] lg:text-[40px] lg:leading-[48px]",
      heading2:
        "text-[28px] leading-[36px] tracking-[-0.02em] md:text-[32px] md:leading-[40px] lg:text-[36px] lg:leading-[44px]",
      heading3:
        "text-[24px] leading-[32px] tracking-[-0.02em] md:text-[28px] md:leading-[36px] lg:text-[32px] lg:leading-[40px]",
      heading4:
        "text-[20px] leading-[28px] tracking-[-0.02em] md:text-[24px] md:leading-[32px] lg:text-[28px] lg:leading-[36px]",
      heading5:
        "text-[18px] leading-[24px] tracking-[-0.02em] md:text-[20px] md:leading-[28px] lg:text-[24px] lg:leading-[32px]",
      heading6:
        "text-[16px] leading-[24px] tracking-[-0.02em] md:text-[18px] md:leading-[24px] lg:text-[20px] lg:leading-[28px]",
      paragraphLarge: "text-[18px] leading-[28px]",
      paragraphMedium: "text-[16px] leading-[24px]",
      paragraphSmall: "text-[14px] leading-[20px]",
      paragraphXSmall: "text-[12px] leading-[20px]",
      labelLarge: "text-[16px] leading-[18px]",
      labelMedium: "text-[14px] leading-[16px]",
      labelSmall: "text-[12px] leading-[16px]",
      labelXSmall: "text-[10px] leading-[14px]",
      overline: "text-[14px] leading-[20px] tracking-wide uppercase",
      overlineSmall: "text-[12px] leading-[16px] tracking-wide uppercase",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    color: {
      default: "",
      // ponytail: --primary token is neutral (black/white), not blue — no brand color token exists yet, so this stays hardcoded until one is added to globals.css
      brand: "text-blue-600 dark:text-blue-400",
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
    Omit<React.HTMLAttributes<HTMLParagraphElement>, "color">,
    VariantProps<typeof textVariants> {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div"; // Allows semantic HTML flexibility
  /**
   * Render string children as raw HTML (dangerouslySetInnerHTML) instead of
   * plain text, so translations can carry inline markup (`<span>`, `<b>`, ...).
   * Only use this for trusted, author-written copy — never for user-supplied
   * strings (task titles, comments, etc.), since it's an XSS vector otherwise.
   */
  html?: boolean;
}

export default function Text({
  className,
  variant,
  weight,
  color,
  as: Component = "p",
  children,
  html = false,
  ...props
}: TextProps) {
  const { locale } = useLocale();
  const content = useTranslatedText(children, locale);
  const resolvedClassName = cn(
    textVariants({ variant, weight, color }),
    className
  );

  if (html && typeof content === "string") {
    return (
      <Component
        className={resolvedClassName}
        {...props}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <Component className={resolvedClassName} {...props}>
      {content}
    </Component>
  );
}

// Only string children are translatable — JSX children (icons, nested
// components) pass through untouched. Anything missing from the dictionary
// just renders in English.
function useTranslatedText(children: React.ReactNode, locale: Locale) {
  const source = typeof children === "string" ? children : null;
  if (!source) return children;
  return dictionaries[locale]?.[source] ?? source;
}

export { textVariants };
