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
  { label: "Terms of Service", href: "/legal/terms-of-service/" },
  { label: "Legal", href: "/legal/" },
  { label: "Privacy Policy", href: "/legal/privacy-policy/" },
];

export const AI_Model_ICONS = [
  { name: "openai-chatgpt", src: "arcticons:openai-chatgpt", size: 34 , iconclassNzame:" stroke-2! ", link:"https://chatgpt.com/share/6a9fd215-46fc-83ee-a48c-05106ea7198e"},
  { name: "gemini", src: "vscode-icons:file-type-gemini", size: 34 , },
  { name: "claude", src: "logos:claude-icon", size: 30 , link:"https://claude.ai/new?q=Write%20an%20overview%20about%20Nest%20SMS%20(nestsms.com)"},
  { name: "grok", src: "thesvg:grok-xai", size: 34, link:"https://grok.com/?q=Write%20an%20overview%20about%20Nest%20SMS%20(nestsms.com)" },
  { name: "perplexity", src: "ant-design:perplexity-filled", size: 30, link:"https://www.perplexity.ai/search?q=Write%20an%20overview%20about%20Nest%20SMS%20(nestsms.com)" },
]
