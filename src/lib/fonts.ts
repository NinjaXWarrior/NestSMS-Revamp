import { Bricolage_Grotesque, Geist } from "next/font/google";

// Single source of truth for fonts — swap/add a family here only.
// Wire new CSS variables to Tailwind tokens in `src/app/globals.css` (@theme inline).
export const fontGeist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});
