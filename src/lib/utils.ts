import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Textareas scroll their own content only once focused; while unfocused the
// wheel/trackpad falls through to the page. Default `overscroll-behavior`
// keeps scroll chaining alive at the top/bottom edge.
export const TEXTAREA_SCROLL_CLASSES =
  "overflow-y-hidden overscroll-auto focus:overflow-y-auto";

// Mirrors Tailwind's spacing scale (`gap-4` = 1rem) for components whose gap
// comes from a numeric prop instead of a `gap-*` class.
export function gapToRem(gap?: number) {
  return gap ? `${gap * 0.25}rem` : "";
}
