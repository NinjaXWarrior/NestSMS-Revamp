// ============================================================================
// howitworks
// ============================================================================

import { BulkSmsFeature, MessageTemplate, PricingPlan, ResellerFeature, SampleCsvFile, SmsCard, SocialProofData, WhyChooseUsData, WorkflowTab } from "@/types/home";

export const tabs: { id: WorkflowTab; label: string; icon: string }[] = [
  { id: "upload", label: "Upload Contacts", icon: "lucide:search" },
  { id: "compose", label: "Compose Message", icon: "lucide:file-text" },
  {
    id: "sent",
    label: "Send bulk SMS",
    icon: "lucide:message-square-text",
  },
];

export const MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    id: "order-confirmation",
    label: "Order Confirmation",
    content:
      "Dear customer, your order #12345 has been confirmed. Thank you for shopping with us!",
  },
  {
    id: "otp",
    label: "OTP Verification",
    content:
      "Your OTP is 482913. Please do not share it with anyone. Valid for 5 minutes.",
  },
  {
    id: "promotion",
    label: "Promotional Offer",
    content:
      "Get 20% off on all items this weekend! Use code WEEKEND20 at checkout. Hurry, offer ends soon.",
  },
];

export const SAMPLE_CSV_FILES: SampleCsvFile[] = [
  { id: "sample1", filename: "contacts1.csv" },
  { id: "sample2", filename: "contacts2.csv" },
  { id: "sample3", filename: "contacts3.csv" },
  { id: "sample4", filename: "contacts3.csv" },
];



// =================================================================
// AdvancedFeatures
// =================================================================

export const ADVANCE_FEATURES = [
  {
    id: "auto-reminder",
    title: "Auto Reminder",
    description:
      "Set up automated daily, weekly, or monthly SMS reminders to alert your customers at the exact right time",
    theme: "blue",
    layout: "text-top",
    pills: ["Once Every Week", "Every Week", "Every Month"],
    image: "/images/home/remainder.avif",
    bottomGradient:true
  },
  {
    id: "campaign-sms",
    title: "Campaign SMS",
    description:
      "Integrate our SMS API with your website or software to automate OTP verification, alerts, and customer communication.",
    theme: "light",
    layout: "image-top",
    image: "/images/home/campaign.avif",
  },
  {
    id: "secure-api",
    title: "Secure API Integration",
    description:
      "Schedule promotional SMS campaigns in advance to automatically reach your customers at the ideal conversion time.",
    theme: "blue",
    layout: "text-top",
    image: "/images/home/api-integration.avif",
  },
];



// =================================================================
// BulkSmsStack
// =================================================================

export const CARDS: SmsCard[] = [
  {
    tag: "Promotional SMS",
    title: "Turn Flash Sales Into Higher Revenue ",
    desc: "Broadcast flash sales, marketing offers, and discount campaigns across all local mobile networks to boost customer engagement and business revenue. ",
    cta: "Get started",
    sender: "TNN_ALERT",
    time: "Today at 6:12 PM",
    msg: "🏷️ Flash sale starts now — 30% off sitewide till midnight.",
    mockup:"/images/home/promotional.avif"
  },
  {
    tag: "Informational SMS",
    title: "Deliver Timely Alerts to Every Customer ",
    desc: "Send critical public announcements, policy updates, holiday notices, and community event alerts to keep all your customers informed on time. ",
    cta: "Learn More",
    sender: "NN_ALERT",
    time: "Today at 2:47 PM",
    msg: "⚠️ Water supply maintenance in Baneshwor, 10 AM–2 PM.",
        mockup:"/images/home/information.avif"

  },
  {
    tag: "Transactional SMS",
    title: "Deliver Quick Real-Time Order Alerts ",
    desc: "Deliver instant booking confirmations, purchase receipts, account statements, and live order tracking updates reliably across all mobile networks.",
    cta: "Learn More",
    sender: "NN_ALERT",
    time: "Today at 9:03 AM",
    msg: "✅ Order #4821 confirmed. Rs. 2,450 charged. Arriving Thu.",
        mockup:"/images/home/transactional.avif"

  },
  {
    tag: "OTP SMS",
    title: "Send Instant Secure Verification Codes ",
    desc: "Deliver time-sensitive verification codes instantly using high-priority, dedicated telecom routing channels to ensure rapid user authentication. ",
    cta: "Learn More",
    sender: "NN_AlERT",
    time: "Today at 7:30 AM",
    msg: "Your verification code is 482 913. Valid for 5 minutes.",
        mockup:"/images/home/otp.avif"

  }
];



// =================================================================
// PricingSection
// =================================================================

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "bronze",
    name: "Bronze",
    description:
      "Best for small businesses and setups for low-volume SMS messaging",

    volume: {
      messages: "2,000 minimum",
      rate: "Rs 1.0/sms",
    },

    adminLimits: {
      fairSendScore: "10/20",
      dailySmsLimit: "500/day",
      monthlySmsLimit: "10,000/mo",
      contacts: "1,000",
      groups: "5",
      users: "2",
      templates: "10",
    },

    features: [
      { name: "NTC & Ncell", included: true },
      { name: "Web Portal", included: true },
      { name: "1 shared sender ID", included: true },
      // { name: "Dashboard (account manager)", included: true },
      // { name: "SLA support", included: true },
      { name: "API access", included: false },
      // { name: "URL shortener", included: false },
      // { name: "Raw content API", included: false },
      // { name: "Dashboard payments", included: false },
      { name: "Custom sender ID", included: false },
    ],

    isHighlighted: false,
  },

  {
    id: "silver",
    name: "Silver",
    description:
      "Ideal for small businesses needing API integration and contact management.",

    volume: {
      messages: "2,001–10,000",
      rate: "Rs 0.9/sms",
    },

    adminLimits: {
      fairSendScore: "15/20",
      dailySmsLimit: "2,000/day",
      monthlySmsLimit: "30,000/mo",
      contacts: "5,000",
      groups: "20",
      users: "5",
      templates: "25",
    },

    features: [
            { name: "NTC & Ncell", included: true },
      { name: "Web Portal", included: true },
      { name: "1 shared sender ID", included: true },
      // { name: "Dashboard (account manager)", included: true },
      // { name: "SLA support", included: true },
      { name: "API access", included: true },
      // { name: "URL shortener", included: false },
      // { name: "Raw content API", included: false },
      // { name: "Dashboard payments", included: false },
      { name: "Custom sender ID", included: false },
    ],

    isHighlighted: false,
  },

  {
    id: "gold",
    name: "Gold",
    description:
      "Great for growing teams needing multiple user seats and higher limits.",

    volume: {
      messages: "10,001–50,000",
      rate: "Rs 0.8/sms",
    },

    adminLimits: {
      fairSendScore: "18/20",
      dailySmsLimit: "5,000/day",
      monthlySmsLimit: "70,000/mo",
      contacts: "20,000",
      groups: "50",
      users: "10",
      templates: "50",
    },

    features: [
            { name: "NTC & Ncell", included: true },
      { name: "Web Portal", included: true },
      { name: "1 shared sender ID", included: true },
      // { name: "Dashboard (account manager)", included: true },
      // { name: "SLA support", included: true },
      { name: "API access", included: true },
      // { name: "URL shortener", included: false },
      // { name: "Raw content API", included: false },
      // { name: "Dashboard payments", included: false },
      { name: "Custom sender ID", included: false },
    ],

    isHighlighted: false,
  },

  {
    id: "platinum",
    name: "Platinum",
    description:
      "Built for large teams with high daily limits and dashboard payments.",

    volume: {
      messages: "50,001–100,000",
      rate: "Rs 0.7/sms",
    },

    adminLimits: {
      fairSendScore: "20/20",
      dailySmsLimit: "15,000/day",
      monthlySmsLimit: "200,000/mo",
      contacts: "50,000",
      groups: "Unlimited",
      users: "15",
      templates: "100",
    },

    features: [
           { name: "NTC & Ncell", included: true },
      { name: "Web Portal", included: true },
      { name: "1 shared sender ID", included: true },
      // { name: "Dashboard (account manager)", included: true },
      // { name: "SLA support", included: true },
      { name: "API access", included: true },
      // { name: "URL shortener", included: false },
      // { name: "Raw content API", included: false },
      // { name: "Dashboard payments", included: false },
      { name: "Custom sender ID", included: false },
    ],

    isHighlighted: false,
  },

  {
    id: "diamond",
    name: "Diamond",
    description:
      "Perfect for high-volume businesses that require massive SMS messaging.",

    volume: {
      messages: "100,000+",
      rate: "Rs 0.6/sms",
    },

    adminLimits: {
      fairSendScore: "20/20",
      dailySmsLimit: "50,000/day",
      monthlySmsLimit: "500,000/mo",
      contacts: "Unlimited",
      groups: "Unlimited",
      users: "20",
      templates: "Unlimited",
    },

    features: [
           { name: "NTC & Ncell", included: true },
      { name: "Web Portal", included: true },
      { name: "1 shared sender ID", included: true },
      // { name: "Dashboard (account manager)", included: true },
      // { name: "SLA support", included: true },
      { name: "API access", included: true },
      // { name: "URL shortener", included: false },
      // { name: "Raw content API", included: false },
      // { name: "Dashboard payments", included: false },
      { name: "Custom sender ID", included: false },
    ],

    isHighlighted: false,
  },

  {
    id: "custom",
    name: "Custom",
    description:
      "Designed for businesses needing custom SMS volume, limits, and pricing.",

    volume: {
      messages: "Negotiated",
      rate: "Negotiated",
    },

    adminLimits: {
      fairSendScore: "Up to 20",
      dailySmsLimit: "Negotiated",
      monthlySmsLimit: "Negotiated",
      contacts: "Unlimited",
      groups: "Unlimited",
      users: "Unlimited",
      templates: "Unlimited",
    },

    features: [
           { name: "NTC & Ncell", included: true },
      { name: "Web Portal", included: true },
      { name: "1 shared sender ID", included: true },
      // { name: "Dashboard (account manager)", included: true },
      // { name: "SLA support", included: true },
      { name: "API access", included: true },
      // { name: "URL shortener", included: false },
      // { name: "Raw content API", included: false },
      // { name: "Dashboard payments", included: false },
      { name: "Custom sender ID", included: true },
    ],

    isHighlighted: true,
  },
];


// =================================================================
// ResellerSection
// =================================================================

export const RESELLER_FEATURES: ResellerFeature[] = [
  {
    id: "dashboard",
    title: "Reseller Dashboard",
    description: "Add new sub-clients, distribute SMS credits, review KYC document verifications, and set retail prices to keep full profit margins.",
    icon: "lucide:hard-drive"
  },
  {
    id: "api",
    title: "Reseller API",
    description: "Provide your sub-clients with white-label API endpoints to trigger campaigns, send OTPs, and programmatically pull live delivery logs.",
    icon: "lucide:code"
  },
  {
    id: "white-label",
    title: "White-Label Branding",
    description: "Connect your custom domain, set brand colors, and upload your official company logo and favicon to deliver a branded client portal.",
    icon: "lucide:paint-roller"
  }
];



// =================================================================
// SocialProofSection
// =================================================================

export const SOCIAL_PROOF: SocialProofData = {
  social: {
    title: "Stay Connected\nWith Us",
    icons: [
      { name: "LinkedIn", src: "/images/shared/social/linkedin.svg", href: "https://www.linkedin.com/company/nest-nepal" },
      { name: "twitter X", src: "/images/icons/twiteer.svg", href: "https://x.com/NestSMS" },
      { name: "Instagram", src: "/images/icons/instagram.svg", href: "https://www.instagram.com/nestnepal" },
      { name: "Facebook", src: "/images/icons/facebook.svg", href: "https://www.facebook.com/nestnepal" }
    ]
  },
  reliability: {
    title: "Commitment to Delivery",
    stat: "99.9%",
    avatars: [
      "/images/home/aditya.png",
       "/images/home/somita.png",
       "/images/home/sneha.png",
       "/images/home/utasav.png",
    ],
    extraCount: "+6",
    description: "Average success rate across mobile networks for all promotional broadcasts, OTPs, and system alerts."
  },
  messages: {
    title: "Messages Delivered",
    stat: "700k+",
    description: "Transactional and marketing SMS messages delivered by our valued clients."
  },
  brands: {
    title: "Brand Associated",
    stat: "250 +"
  }
};



// =================================================================
// WhyChooseUs
// =================================================================

export const WHY_CHOOSE_US_DATA: WhyChooseUsData = {
  title: "Why Choose Nest SMS as Your Bulk SMS Service",
  description:
    "Connect with thousands of customers across Nepal using a bulk SMS platform built for speed and reliability. Whether you need to deliver high-volume promotional broadcasts or instant OTP, Nest SMS provides AI-powered tools, spam protection, a secure API, and transparent local pricing to help your business scale effortlessly.",
  features: [
    "99.9% High-Priority Delivery Success Rate",
    "Smart AI writing & Multi-Language Support",
    "Advanced Content Filtering & Spam Protection",
    "Real-Time Analytics & Carrier Insights",
    "Instant Credits Top-Ups via Local Payment",
    "Custom Sender ID for Enhanced Brand Trust",
  ],
  cta: {
    label: "Get started",
    href: "https://myaccount.nestsms.com/",
  },
};



// =================================================================
// BulkSmsFeaturesSection
// =================================================================

export const BULK_SMS_FEATURES: BulkSmsFeature[] = [
  {
    id: "nepal-coverage",
    cardTitle: "All Over Nepal",
    previewImage: "/images/home/availability.avif",
    previewBackground: "bg-gradient-to-b from-[#eaf2ff] to-[#f4f7fb]",
    icon: "lucide:map",
    title: "All Over Nepal Coverage",
    description: "Guaranteed message delivery across all 77 districts in Nepal with fast, high-priority direct channels over NTC and Ncell networks."
  },
      {
    id: "local-payments",
    cardTitle: "Local Payment Gateways",
    previewImage: "/images/home/payments.avif",
    previewBackground: "bg-gradient-to-b from-[#eaf8ff] to-[#f2f7fc]",
    icon: "fluent:wallet-credit-card-16-regular",
    title: "Local Payment Gateways",
    description: "Top up your SMS credit balance instantly using eSewa, Khalti, Fonepay, or direct local bank transfers without traditional complexities."
  },
  {
    id: "security-2fa",
    cardTitle: "Advance 2FA Security",
    previewImage: "/images/home/security.avif",
    previewBackground: "bg-gradient-to-b from-[#eef4ff] to-[#f6f9fc]",
    icon: "lucide:zap",
    title: "Advanced Security",
    description: "Protect your business and customer details with simple two-step authentication security, powerful data safety, and privacy controls."
  },
  {
    id: "ai-assistant",
    cardTitle: "",
    previewImage: "/images/home/ai-powered.avif",
    previewBackground: "bg-gradient-to-b from-[#e8e7fa] via-[#f7ebf2] to-[#faeee7]",
    icon: "lucide:sparkles",
    title: "Built-in AI Smart Assistant",
    description: "Drafts promotional SMS copy, generates message drafts, and suggests campaigns based on past customer activity and profile data."
  },
  {
    id: "real-time-analytics",
    cardTitle: "Live Analytics",
    previewImage: "/images/home/advancedReporting.avif",
    previewBackground: "bg-gradient-to-b from-[#eaf8ff] to-[#f2f7fc]",
    icon: "lucide:bar-chart-3",
    title: "Real-Time Carrier Analytics",
    description: "Track delivery receipts, open rates, and network performance in real-time across both NTC and Ncell telecom routes."
  },

];