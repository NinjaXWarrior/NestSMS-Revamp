import type { LucideIcon } from "lucide-react";
import { GET_STARTED_URL } from "@/constants/common-content";

// ---------- Logos ----------
export const NEST_SMS_DESKTOP_LOGO_SRC =
  "/images/shared/navbar/nestSmsLogo.png";
export const NEST_SMS_MOBILE_LOGO_SRC =
  "/images/shared/navbar/mobile-nestsms-logo.png";
export const WHATSAPP_LOGO_SRC = "/images/shared/navbar/whatsapp.png";

// Unified to a single source of truth here — update if one was a typo.
export const PHONE_HREF = "https://wa.link/9i7c8w";
export const EMAIL_HREF = "mailto:info@nestsms.com";
export const EMAIL_DISPLAY = "info@nestsms.com";
export const PHONE_DISPLAY = "+977-9715111199";
export const PHONE_TEL = "tel:+9779715111199";
export const LOGIN_URL = "https://myaccount.nestsms.com/login";

// ---------- Top bar ----------
export const TOPBAR_PROMO = {
  // Edit the offer here; keep it factual.
  text: "Bulk SMS to NTC & Ncell across Nepal · Pay with eSewa, Khalti & Fonepay",
  cta: "Get Started",
  href: GET_STARTED_URL,
};

export const SUPPORT_LINKS = [
  { label: "Contact Us", href: "/contact-us/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Developer Docs", href: "/docs/" },
  { label: "WhatsApp Us", href: PHONE_HREF },
  { label: "Email Support", href: EMAIL_HREF },
];

// ---------- Shared types ----------
export interface NavMenuProps {
  onOpenChange?: (open: boolean) => void;
}
export interface NavbarProps {
  className?: string;
}

export type NavGroupItem = {
  label: string;
  description: string;
  href?: string;
  icon?: LucideIcon;
  iconSrc?: string;
};

export type NavGroup = {
  title?: string;
  items: NavGroupItem[];
};

export type NavItem = {
  id: number;
  label: string;
  subMenus?: NavGroup[];
  link?: string;
};

export type MobileSubItem = {
  label: string;
  href?: string;
  iconSrc: string;
};

export type MobileNavItem = {
  id: number;
  label: string;
  link?: string;
  subItems?: MobileSubItem[];
};

export type MenuPanelProps = {
  isMenuOpen: boolean;
  openItemId: number | null;
  toggleItem: (id: number) => void;
  onClose: () => void;
};

export type SocialLink = {
  label: string;
  href: string;
  /** Monochrome white brand mark under public/images/shared/social/. */
  src: string;
};

// ---------- Desktop nav ----------
const TOOL_ITEMS: NavGroupItem[] = [
  {
    label: "SMS Length Calculator",
    description: "Character count, encoding & segment usage",
    href: "/sms-length-calculator/",
    iconSrc: "/images/shared/navbar/cash_icon.svg",
  },
  {
    label: "Unicode Detection",
    description: "Find characters that switch SMS to Unicode",
    href: "/sms-unicode-checker/",
    iconSrc: "/images/shared/navbar/calculation_icon.svg",
  },
  {
    label: "URL Shortener",
    description: "Short links with click tracking for SMS",
    href: "/url-shortener/",
    iconSrc: "/images/shared/navbar/calculation_icon.svg",
  },
  {
    label: "VCF to CSV",
    description: "Turn phone contacts into an upload-ready CSV",
    href: "/vcf-to-csv/",
    iconSrc: "/images/shared/navbar/document_icon.svg",
  },
  {
    label: "Language Translator",
    description: "Translate SMS copy into Nepali and more",
    href: "/language-translator/",
    iconSrc: "/images/shared/navbar/translate_icon.svg",
  },
];

const COMPANY_ITEMS: NavGroupItem[] = [
  {
    label: "About Us",
    description: "Who we are and how we got here",
    href: "/about-us/",
    iconSrc: "/images/shared/navbar/document_icon.svg",
  },
  {
    label: "Contact Us",
    description: "Talk to sales or support",
    href: "/contact-us/",
    iconSrc: "/images/shared/navbar/cash_icon.svg",
  },
  {
    label: "FAQ",
    description: "Answers to common questions",
    href: "/faq/",
    iconSrc: "/images/shared/navbar/calculation_icon.svg",
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 1, label: "Features", link: "/features/" },
  { id: 2, label: "Tools", subMenus: [{ items: TOOL_ITEMS }] },
  { id: 3, label: "Developers", link: "/docs/" },
  { id: 4, label: "Pricing", link: "/#pricing" },
  { id: 5, label: "Company", subMenus: [{ items: COMPANY_ITEMS }] },
];

// ---------- Mobile nav ----------
const toMobile = (items: NavGroupItem[]): MobileSubItem[] =>
  items.map(({ label, href, iconSrc }) => ({ label, href, iconSrc: iconSrc ?? "" }));

export const MOBILE_NAV_ITEMS: MobileNavItem[] = [
  { id: 1, label: "Features", link: "/features/" },
  { id: 2, label: "Tools", subItems: toMobile(TOOL_ITEMS) },
  { id: 3, label: "Developers", link: "/docs/" },
  { id: 4, label: "Pricing", link: "/#pricing" },
  { id: 5, label: "Company", subItems: toMobile(COMPANY_ITEMS) },
];

// ---------- Social links ----------
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/nestnepal",
    src: "/images/shared/social/facebook-glyph.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/nest-nepal",
    src: "/images/shared/social/linkedin-glyph.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nestnepal",
    src: "/images/shared/social/instagram-glyph.svg",
  },
  {
    label: "X",
    href: "https://x.com/NestSMS",
    src: "/images/shared/social/x-glyph.svg",
  },
];
