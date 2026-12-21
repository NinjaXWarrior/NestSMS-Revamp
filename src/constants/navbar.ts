import type { LucideIcon } from "lucide-react";

// ---------- Logos ----------
export const NEST_SMS_DESKTOP_LOGO_SRC =
  "/images/shared/navbar/nestSmsLogo.png";
export const NEST_SMS_MOBILE_LOGO_SRC =
  "/images/shared/navbar/mobile-nestsms-logo.png";
export const WHATSAPP_LOGO_SRC = "/images/shared/navbar/whatsapp.png";

// Unified to a single source of truth here — update if one was a typo.
export const PHONE_HREF = "https://wa.link/9i7c8w";
export const PHONE_DISPLAY = "+977-9715111199";
export const EMAIL_HREF = "mailto:info@nestsms.com";
export const EMAIL_DISPLAY = "info@nestsms.com";

// ---------- Top bar ----------
export const TOPBAR_PROMO = {
  // Edit the offer here; keep it factual.
  text: "Bulk SMS to NTC & Ncell across Nepal · Pay with eSewa, Khalti & Fonepay",
};

export const SUPPORT_LINKS = [
  { label: "FAQ", href: "/faq/" },
  { label: "Developer Docs", href: "/docs/" },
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
export const NAV_ITEMS: NavItem[] = [
  { id: 1, label: "Features", link: "/features" },
  {
    id: 2,
    label: "Tools",
    subMenus: [
      {
        items: [
          {
            label: "Character Counter ",
            description: "Character count, encoding & segment usage",
            href: "/sms-length-calculator/",
            iconSrc: "/images/shared/navbar/cash_icon.svg",
          },
          {
            label: "Unicode  Detection",
            description: "Find Unicode characters in your SMS",
            href: "/sms-unicode-checker/",
            iconSrc: "/images/shared/navbar/calculation_icon.svg",
          },
          // {
            // label: "URL Shortener",
            // description: "URL shortening and click tracking service for SMS",
            // href: "/url-shortener/",
            // iconSrc: "/images/shared/navbar/calculation_icon.svg",
          // },
          {
            label: "VCF to CSV",
            description: "Turn phone contacts into a CSV file",
            href: "/vcf-to-csv/",
            iconSrc: "/images/shared/navbar/document_icon.svg",
          },
          {
            label: "Roman to Nepali",
            description: "Type in English letters, get Nepali Unicode",
            href: "/roman-to-nepali/",
            iconSrc: "/images/shared/navbar/roman2nepali.svg",
          },
          // {
            // label: "GPA Calculator",
            // description: "Calculate your GPA quickly and easily.",
            // href: "/gpa-calculator/",
            // iconSrc: "/images/shared/navbar/gpa.svg",
          // },
          // {
            // label: "Unicode to Preeti",
            // description: "Convert Nepali Unicode text into Preeti font format.",
            // href: "/unicode-to-preeti/",
            // iconSrc: "/images/shared/navbar/unicode-to-preeti.svg",
          // },
          // {
            // label: "Preeti to Unicode",
            // description: "Convert Preeti font text into Nepali Unicode.",
            // href: "/preeti-to-unicode/",
            // iconSrc: "/images/shared/navbar/preeti-to-unicode.svg",
          // },
          // {
            // label: "Language Translator",
            // description: "Character count, encoding & segment usage",
            // href: "/language-translator/",
            // iconSrc: "/images/shared/navbar/translate_icon.svg",
          // },
        ],
      },
    ],
  },
  { id: 4, label: "Contact Us", link: "/contact-us/" },
  { id: 5, label: "About Us", link: "/about-us/" },
];

// ---------- Mobile nav ----------
export const MOBILE_NAV_ITEMS: MobileNavItem[] = [
  { id: 1, label: "Features", link: "/features/" },
  {
    id: 2,
    label: "Tools",
    subItems: [
      {
        label: "SMS Length & Pricing Calculator",
        href: "/sms-length-calculator/",
        iconSrc: "/images/shared/navbar/cash_icon.svg",
      },
      {
        label: "Unicode Character Calculator",
        href: "/sms-unicode-checker/",
        iconSrc: "/images/shared/navbar/calculation_icon.svg",
      },
      {
        label: "VCF to CSV",
        href: "/vcf-to-csv/",
        iconSrc: "/images/shared/navbar/document_icon.svg",
      },
      {
        label: "Roman to Nepali",
        href: "/roman-to-nepali/",
        iconSrc: "/images/shared/navbar/roman2nepali.svg",
      },
      // {
        // label: "GPA Calculator",
        // href: "/gpa-calculator/",
        // iconSrc: "/images/shared/navbar/gpa.svg",
      // },
      // {
        // label: "Unicode to Preeti",
        // href: "/unicode-to-preeti/",
        // iconSrc: "/images/shared/navbar/unicode-to-preeti.svg",
      // },
        // {
          // label: "Preeti to Unicode",
          // href: "/preeti-to-unicode/",
          // iconSrc: "/images/shared/navbar/preeti-to-unicode.svg",
        // },
      // {
        // label: "Language Translator",
        // href: "/language-translator/",
        // iconSrc: "/images/shared/navbar/translate_icon.svg",
      // },
    ],
  },
  { id: 4, label: "Contact Us", link: "/contact-us/" },
  { id: 5, label: "About Us", link: "/about-us/" },
];

// ---------- Social links ----------
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "X",
    href: "https://x.com/NestSMS",
    src: "/images/shared/social/x-glyph.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nestnepal",
    src: "/images/shared/social/instagram-glyph.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/nest-nepal",
    src: "/images/shared/social/linkedin-glyph.svg",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/nestnepal",
    src: "/images/shared/social/facebook-glyph.svg",
  },
];
