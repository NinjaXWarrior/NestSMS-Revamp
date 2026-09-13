import { Container, Text } from "@/components/common/layout";
import WorkflowInteractive from "./WorkflowInteractive";

// --- Local Data ---
type TabId = "upload" | "compose" | "sent";

const WORKFLOW_DATA = [
  {
    id: "upload" as TabId,
    tabLabel: "Upload Contacts",
    tabIcon: "lucide:search",
    title: "Import Your Audience Easily",
    description:
      "Upload your contact lists in seconds using CSV or Excel formats, and automatically map fields for personalized campaigns.",
    subFeatures: [
      {
        title: "Fast CSV Uploads",
        description:
          "Quickly import thousands of contacts without formatting errors or manual entry delays.",
      },
      {
        title: "Automatic Field Mapping",
        description:
          "System automatically detects names, numbers, and custom variables for dynamic messaging.",
      },
      {
        title: "Duplicate Removal",
        description:
          "Save credits with built-in data cleaning that automatically removes duplicate numbers.",
      },
    ],
  },
  {
    id: "compose" as TabId,
    tabLabel: "Compose Message",
    tabIcon: "lucide:file-text",
    title: "Draft Personalized SMS Campaigns",
    description:
      "Write compelling messages, use dynamic tags for personalization, and ensure perfect delivery with our built-in character analyzer.",
    subFeatures: [
      {
        title: "Dynamic Placeholders",
        description:
          "Insert customer names, order IDs, or dates to make every message feel personal.",
      },
      {
        title: "Multi-language Unicode",
        description:
          "Type in English or Nepali with full Devanagari support and real-time character counting.",
      },
      {
        title: "Template Library",
        description:
          "Save time by choosing from pre-approved templates for OTPs, alerts, and marketing.",
      },
    ],
  },
  {
    id: "sent" as TabId,
    tabLabel: "Send Bulk SMS",
    tabIcon: "lucide:message-square",
    title: "Launch & Track Instantly",
    description:
      "Send your campaign immediately or schedule it for the perfect time. Monitor delivery rates and click-throughs in real time.",
    subFeatures: [
      {
        title: "Smart Scheduling",
        description:
          "Plan your campaigns ahead of time to hit customer inboxes during peak engagement hours.",
      },
      {
        title: "High Delivery Rate",
        description:
          "Direct carrier connections with NTC and Ncell ensure 99.9% priority delivery.",
      },
      {
        title: "Real-time Analytics",
        description:
          "Track delivered, pending, and failed messages live directly from your dashboard.",
      },
    ],
  },
];

// --- Main Component ---
export default function HowItWorksWorkflow() {
  return (
    <section className="relative mb-12! overflow-hidden bg-linear-to-b from-[#AACEFF] to-[#FFF8EB]/20 pt-10 sm:pt-20">
      <div className="absolute top-0 right-0 left-0 h-10 bg-linear-to-b from-white"></div>
      <Container className="relative z-10">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <Text as="h2" variant="heading2" weight="bold" className="text-slate-900">
            How to Send Bulk SMS in Nepal?
          </Text>
        </div>

        {/* Interactive Tabs and Content */}
        <WorkflowInteractive data={WORKFLOW_DATA} />
      </Container>
    </section>
  );
}
