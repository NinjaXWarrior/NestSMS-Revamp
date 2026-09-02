import { FooterLink, FooterNavigationGroups } from "@/types/Footer";

// --- export Constants ---
export const FOOTER_NAVIGATION: FooterNavigationGroups = {
  Product: [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features/bulk-sms/" },
    { label: "Blog", href: "/blog/" },
  ],
  Company: [
    { label: "About", href: "/about/" },
    { label: "Contact us", href: "/contact/" },
    { label: "FAQ", href: "/faq/" },
  ],
  Tools: [
    { label: "VCF to CSV", href: "/tools/vcf-to-csv/" },
    { label: "URL Shortener", href: "/tools/url-shortener/" },
    { label: "Language translator", href: "/tools/language-translator/" },
    { label: "SMS length calculator", href: "/tools/tools/sms-length/" },
    { label: "UniCode length calculator", href: "/tools/unicode-length/" },
  ],
};

export const CONTACT_INFO: FooterLink[] = [
  { label: "Call us : +977-9815-1111-99", href: "tel:+9779815111199" },
  {
    label: "Kupondole, Lalitpur, Nepal",
    href: "https://maps.app.goo.gl/UgZPuiogk4TA9qPaA",
  },
  { label: "support@nestsms.com.np", href: "mailto:support@nestsms.com.np" },
];

export const PAYMENT_GATEWAYS = [
  { src: "/images/shared/payments/esewa.svg", alt: "eSewa" },
  { src: "/images/shared/payments/fonepay.svg", alt: "FonePay" },
  { src: "/images/shared/payments/khalti.svg", alt: "Khalti" },
];

export const AI_ICONS = [
  { src: "/images/shared/ai/chatgpt.svg", alt: "ChatGPT" },
  { src: "/images/shared/ai/claude.svg", alt: "Claude" },
  { src: "/images/shared/ai/perplexity.svg", alt: "Perplexity" },
  { src: "/images/shared/ai/gemini.svg", alt: "Gemini" },
  { src: "/images/shared/ai/grok.svg", alt: "Copilot" },
];

export const LEGAL_LINKS = [
  { label: "Terms of Service", href: "/terms-of-service/" },
  { label: "Legal", href: "/legal/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
];

export const AI_Model_ICONS = [
  { name: "openai-chatgpt", src: "/images/shared/icons/arcticons--openai-chatgpt.svg", size: 24 },
  { name: "gemini", src: "/images/shared/icons/vscode-icons--file-type-gemini.svg", size: 24 },
  { name: "claude", src: "/images/shared/icons/logos--claude-icon.svg", size: 24 },
  { name: "grok", src: "/images/shared/icons/bxl--grok.svg", size: 24 },
  { name: "perplexity", src: "/images/shared/icons/ant-design--perplexity-filled.svg", size: 24 },
]
