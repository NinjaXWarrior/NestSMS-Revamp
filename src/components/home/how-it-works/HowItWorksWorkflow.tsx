import { Container, Text } from "@/components/common/layout";
import WorkflowInteractive from "./WorkflowInteractive";

// --- Local Data ---
type TabId = "upload" | "compose" | "sent";

const WORKFLOW_DATA = [
  {
    id: "upload" as TabId,
    tabLabel: "Upload Contacts",
    tabIcon: "lucide:search",
    title: "Upload Contacts",
    description:
      "Import your customer phone lists easily via a CSV or Excel file, or organize them directly into targeted groups.",
    subFeatures: [
      {
        title: "Spreadsheet Import ",
        icon: "lucide:file-spreadsheet",
        description:
          "Upload your recipient lists easily using standard CSV or Excel document formats for fast contact import.",
      },
      {
        title: "Custom Variables",
        icon: "lucide:brackets",
        description:
          "Use custom data columns like phone numbers and unique codes to personalize every message sent. ",
      },
      {
        title: "Group Management",
        icon: "lucide:users",
        description:
          "Choose group contacts from the group list  to easily run targeted batch deliveries for your campaigns.",
      },
    ],
  },
  {
    id: "compose" as TabId,
    tabLabel: "Compose Message",
    tabIcon: "lucide:file-text",
    title: "Compose Message",
    description:
      "Create personalized promotional or OTP copy manually, or use our customizable template tools to generate custom drafts.",
    subFeatures: [
      {
        title: "Dynamic Content",
        icon: "lucide:zap",
        description:
          "Insert custom template variables directly into your text for highly personalized messaging and user engagement.",
      },
      {
        title: "Live Encoding",
        icon: "lucide:activity",
        description:
          "Track character limits and real-time GSM-7 encoding status while you type to control message parts. ",
      },
      {
        title: "Link Tracking",
        icon: "lucide:link",
        description:
          "Add smart tracking links to monitor clicks and view detailed individual recipient campaign analytics. ",
      },
    ],
  },
  {
    id: "sent" as TabId,
    tabLabel: "Send Bulk SMS",
    tabIcon: "lucide:message-square",
    title: "Send Bulk SMS",
    description: "Choose customized pricing tiers with affordable SMS plans for every business.",
    subFeatures: [
      {
        title: "Instant Delivery",
        icon: "lucide:send",
        description:
          "Broadcast your marketing campaigns immediately without any wait times to reach users right away. ",
      },
      {
        title: "SMS Scheduling",
        icon: "lucide:calendar-clock",
        description:
          "Plan your upcoming campaigns by scheduling messages for specific future dates and delivery times. ",
      },
      {
        title: "Repeating Reminders",
        icon: "lucide:repeat",
        description:
          "Set up automated schedules to send messages daily or on your preferred recurring cycle smoothly. ",
      },
    ],
  },
];

// --- Main Component ---
export default function HowItWorksWorkflow() {
  return (
    <section className="sm:from-primary/45 relative mb-6 overflow-x-clip bg-linear-to-b from-[#AACEFF]/60 pt-14 pb-20 sm:mb-8 sm:pt-18 sm:pb-24 lg:mb-10 lg:pt-20 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-36 bg-linear-to-b from-white sm:h-48 lg:h-50"
      />
      <Container className="relative z-10">
        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <Text as="h2" variant="heading2" weight="semibold" className="text-slate-900">
            How to Send Bulk SMS in Nepal?
          </Text>
        </div>

        {/* Interactive Tabs and Content */}
        <WorkflowInteractive data={WORKFLOW_DATA} />
      </Container>
    </section>
  );
}
