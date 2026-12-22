import { FooterLink, FooterNavigationGroups } from "@/types/Footer";

// --- export Constants ---
export const FOOTER_NAVIGATION: FooterNavigationGroups = {
  Product: [
    { label: "Features", href: "/features/" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Developer Docs", href: "/docs/" },
  ],
  Tools: [
    { label: "SMS length calculator", href: "/sms-length-calculator/" },
    { label: "Unicode checker", href: "/sms-unicode-checker/" },
    // { label: "URL Shortener", href: "/url-shortener/" },
    { label: "VCF to CSV", href: "/vcf-to-csv/" },
    {label:"Roman to Nepali", href:"/roman-to-nepali"},
    {label:"GPA Calculator", href:"/gpa-calculator"},
    { label: "Unicode to Preeti", href: "/unicode-to-preeti" },
    { label: "Preeti to Unicode", href: "/preeti-to-unicode" },
    // { label: "Language translator", href: "/language-translator/" },
  ],
  Company: [
    { label: "About", href: "/about-us/" },
    { label: "Contact us", href: "/contact-us/" },
    { label: "FAQ", href: "/faq/" },
  ],
};

export const CONTACT_INFO: FooterLink[] = [
  { label: "Call: +977-9715111199", href: "tel:+9779715111199" },
  { label: "WhatsApp us", href: "https://wa.link/9i7c8w" },
  { label: "support@nestsms.com.np", href: "mailto:support@nestsms.com.np" },
  {
    label: "Bagdol, Lalitpur, Nepal",
    href: "https://maps.app.goo.gl/UgZPuiogk4TA9qPaA",
  },
];

export const SUPPORT_HOURS = "Sunday to Friday, 10 AM to 6 PM";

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
  { label: "Terms and Conditions", href: "/terms-and-conditions/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
];

export const AI_Model_ICONS = [
  {
    name: "ChatGPT",
    src: "/images/shared/ai/chatgpt.svg",
    link: "https://chatgpt.com/share/6a9fd215-46fc-83ee-a48c-05106ea7198e",
  },
  {
    name: "Claude",
    src: "/images/shared/ai/claude.svg",
    link: "https://claude.ai/new?q=Write%20an%20overview%20about%20Nest%20SMS%20(nestsms.com)",
  },
  {
    name: "Grok",
    src: "/images/shared/ai/grok.svg",
    link: "https://grok.com/?q=Write%20an%20overview%20about%20Nest%20SMS%20(nestsms.com)",
  },
  {
    name: "Perplexity",
    src: "/images/shared/ai/perplexity.svg",
    link: "https://www.perplexity.ai/search?q=Write%20an%20overview%20about%20Nest%20SMS%20(nestsms.com)",
  },
];
