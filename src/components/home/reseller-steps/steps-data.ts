export type ResellerStageId =
  "account-access" | "domain-dns" | "rebranding-smtp" | "wallet-clients";

export interface ResellerStageItem {
  id: ResellerStageId;
  number: string;
  title: string;
  description: string;
  note: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
}

export const RESELLER_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "contact",
    title: "Business email & Nepal mobile",
    detail: "A business email address and a 10-digit mobile number starting with 98 or 97.",
  },
  {
    id: "domain",
    title: "Root domain & DNS access",
    detail:
      "Your root domain (e.g. yourcompany.com) with DNS access for TXT verification and backend/frontend CNAMEs.",
  },
  {
    id: "brand-assets",
    title: "Branding & payment gateways",
    detail:
      "Brand logo, browser tab favicon, brand colours, and optional eSewa, Khalti, or Fonepay merchant keys.",
  },
  {
    id: "smtp",
    title: "SMTP email credentials",
    detail: "Host, port, username, password, and sender address for client verification emails.",
  },
  {
    id: "kyc-docs",
    title: "6 KYC documents (max 10 MB each)",
    detail:
      "National ID (front/back), Citizenship (front/back), PAN/VAT, and Business registration.",
  },
  {
    id: "kyc-numbers",
    title: "4 KYC registration numbers",
    detail: "9-digit PAN/VAT, 10-digit National ID, Citizenship number, and Business registration.",
  },
];

export const RESELLER_STAGES: ResellerStageItem[] = [
  {
    id: "account-access",
    number: "01",
    title: "Create Reseller Account",
    description: "Sign up, verify your email, and call +977-9715111199 to unlock reseller access.",
    note: "Export existing contacts before upgrading.",
  },
  {
    id: "domain-dns",
    number: "02",
    title: "Connect Custom Domain",
    description: "Verify your root domain via TXT and point both CNAME records to go live.",
    note: "Keep Cloudflare proxy off (DNS only).",
  },
  {
    id: "rebranding-smtp",
    number: "03",
    title: "Branding, Payment Gateways & SMTP",
    description: "Style your login page, add payment keys, and verify outgoing SMTP email.",
    note: "100% white-label under your own brand.",
  },
  {
    id: "wallet-clients",
    number: "04",
    title: "Top Up & Add Clients",
    description: "Load wallet credit via eSewa, Khalti, or Fonepay and set your own client rates.",
    note: "Approve client KYC directly from your portal.",
  },
];
