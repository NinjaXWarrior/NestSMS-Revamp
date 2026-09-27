// ============================================================================
// HOW IT WORKS
// ============================================================================

//HowItWorksWorkflow
export type WorkflowTab = "upload" | "compose" | "sent";

//home.ts
export interface MessageTemplate {
  id: string;
  label: string;
  content: string;
}

export interface SampleCsvFile {
  id: string;
  filename: string;
}

//TabNavigation
export interface TabNavigationProps {
  activeTab: WorkflowTab;
  onTabChange: (tab: WorkflowTab) => void;
}

//UploadContactsTab
export interface UploadContactsTabProps {
  isUploading: boolean;
  onUpload: () => void;
}

//ComposeMessageTab
export interface ComposeMessageTabProps {
  message: string;
  isNepali: boolean;
  selectedTemplate: string;
  isSending: boolean;
  onMessageChange: (value: string) => void;
  onToggleNepali: (checked: boolean) => void;
  onSelectTemplate: (templateId: string) => void;
  onSend: () => void;
}

//SentTab
export interface SentTabProps {
  message: string;
}

//PhoneMockup
export interface PhoneMockupProps {
  message: string;
  variant?: "ios" | "android";
  iphoneFrame?: boolean;
  className?: string;
  shadow?: boolean;
  size?: "small" | "medium" | "large";
}



// =================================================================
//  BulkSmsFeaturesSection
// =================================================================

export interface BulkSmsFeature {
  id: string;
  cardTitle?: string;
  previewImage: string;
  previewBackground: string;
  icon: string;
  title: string;
  description: string;
}



// =================================================================
// AdvancedFeatures
// =================================================================
export interface AdvancedFeature {
  id: string;
  title: string;
  description: string;
  theme: "blue" | "light";
  layout: "text-top" | "image-top";
  pills?: string[];
  image: string;
  bottomGradient?: boolean;
}



// =================================================================
// TierSelector
// =================================================================

export interface TierSelectorProps {
  tiers: { id: string; name: string }[];
  selectedTier: string;
  onSelect: (id: string) => void;
}



// =================================================================
// BulkSmsStack
// =================================================================
export interface SmsCard {
  tag: string;
  title: string;
  desc: string;
  cta: string;
  sender: string;
  time: string;
  msg: string;
  mockup: string;
}



// =================================================================
// PricingSection
// =================================================================

export type PricingPlan = {
  id: string;
  name: string;
  description: string;

  volume: {
    messages: string;
    rate: string;
  };

  adminLimits: {
    fairSendScore: string;
    dailySmsLimit: string;
    monthlySmsLimit: string;
    contacts: string;
    groups: string;
    users: string;
    templates: string;
  };

  features: { name: string, included: boolean }[];

  isHighlighted: boolean;
};



// =================================================================
// ResellerSection
// =================================================================
export interface ResellerFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}



// =================================================================
// SocialProofSection
// =================================================================
export interface SocialIcon {
  name: string;
  src: string;
  href?: string;
}

export interface SocialData {
  title: string;
  icons: SocialIcon[];
}

export interface ReliabilityData {
  title: string;
  stat: string;
  avatars: string[];
  extraCount: string;
  description: string;
}

export interface MessagesData {
  title: string;
  stat: string;
  description: string;
}

export interface BrandsData {
  title: string;
  stat: string;
}

export interface SocialProofData {
  social: SocialData;
  reliability: ReliabilityData;
  messages: MessagesData;
  brands: BrandsData;
}



// =================================================================
// WhyChooseUs
// =================================================================
export interface CtaData {
  label: string;
  href: string;
}

export interface WhyChooseUsData {
  title: string;
  description: string;
  features: string[];
  cta: CtaData;
}
