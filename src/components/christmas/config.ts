import { GET_STARTED_URL } from "@/constants/common-content";
import { PHONE_HREF } from "@/constants/navbar";

// Seasonal Christmas theme. Set to false to remove every Christmas touch from the site at once.
export const CHRISTMAS_ENABLED = true;

export const CHRISTMAS_OFFER = {
  // Offer enquiries go to our WhatsApp.
  href: PHONE_HREF,
};

// Aurora gradient for the hero's "Bulk SMS": sky blue, mint, peach and pink, deep enough to read on white.
export const CHRISTMAS_AURORA = ["#38a8e8", "#2ec4b6", "#f2a65a", "#ec7fb0"];

export type ChristmasGiftOffer = {
  badge: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: "arrow" | "whatsapp";
};

export const CHRISTMAS_FOOTER_GIFTS: readonly ChristmasGiftOffer[] = [
  {
    badge: "Christmas Special",
    title: "Festive Bulk SMS Packages",
    description:
      "Custom volume rates across NTC & Ncell with instant eSewa, Khalti & Fonepay top-ups.",
    cta: "Get a Quote",
    href: CHRISTMAS_OFFER.href,
    icon: "whatsapp",
  },
  {
    badge: "Developer Ready",
    title: "98% OTP Delivery & API",
    description:
      "High-priority direct NTC & Ncell routes with live delivery telemetry and framework guides.",
    cta: "Explore API Docs",
    href: "/docs/",
    icon: "arrow",
  },
  {
    badge: "Enterprise",
    title: "Custom Sender ID & Bulk Plans",
    description:
      "Send under your own brand name with custom volume rates and dedicated local support.",
    cta: "WhatsApp Us",
    href: PHONE_HREF,
    icon: "whatsapp",
  },
  {
    badge: "Get Started Free",
    title: "Start Free + Built-in AI Assistant",
    description:
      "Create your account in minutes and draft Nepali or English festive campaigns with AI.",
    cta: "Get Started Free",
    href: GET_STARTED_URL,
    icon: "arrow",
  },
];
