export type DashboardPortal = "admin" | "client";
export type DashboardPeriod = "today" | "month" | "year";
export type DashboardView = "dashboard" | "live-messages" | "routes" | "clients";
export type ClientDashboardView = "dashboard" | "send-sms" | "templates" | "routes" | "contacts";
export type ClientSmsPeriod = "today" | "month" | "year" | "overall";
export type TrafficMetric = "messages" | "credits" | "revenue";
export type TrafficCarrier = "all" | "ntc" | "ncell" | "other";
export type ClientScope = "direct" | "all";
export type KpiCardKey = "credits" | "messages" | "revenue" | "average_revenue";
export type StatusTone = "good" | "warning" | "bad" | "muted";

export interface SparklinePoint {
  bucket: string;
  value: number;
}

export interface KpiPeriodSnapshot {
  value: number;
  changePercent: number;
  sparkline: SparklinePoint[];
}

export interface KpiCardConfig {
  key: KpiCardKey;
  title: string;
  isCurrency: boolean;
  isInverted?: boolean;
  targetView: DashboardView;
  detailText: (value: number, scope: ClientScope) => string;
  periods: Record<DashboardPeriod, KpiPeriodSnapshot>;
}

export interface OperationMetrics {
  walletBalance: number;
  clientsTotal: number;
  clientsActive: number;
  clientsInactive: number;
  clientsBlocked: number;
  clientsAddedLast30Days: number;
  pendingKycTotal: number;
  kycAwaitingReview: number;
  kycAwaitingCustomer: number;
  pendingSenderIds: number;
  messageRequests: number;
}

export interface TrafficBucket {
  bucket: string;
  ntc: number;
  ncell: number;
  other: number;
  revenue: number;
}

export interface RouteHealthRow {
  id: string;
  name: string;
  status: "active" | "idle" | "disabled";
  statusTone: StatusTone;
  successRate: number | null;
  assignedOrganizations: number;
  carrier: "NTC" | "Ncell" | "Multi-Carrier";
  latencyMs: number | null;
}

export interface FinancialTile {
  label: string;
  value: number;
}

export interface WalletActivityRow {
  key: string;
  label: string;
  amount: number;
  changePercent: number;
}

export interface AttentionItem {
  key: string;
  label: string;
  severity: "urgent" | "warning";
  targetView: DashboardView;
}

export interface LiveMessageItem {
  id: string;
  senderId: string;
  recipient: string;
  carrier: "NTC" | "Ncell";
  category: "OTP" | "Transactional" | "Promotional";
  preview: string;
  status: "delivered" | "queued" | "pending";
  credits: number;
  timestamp: string;
}

export interface ClientAccountRow {
  id: string;
  organizationName: string;
  tier: "Enterprise" | "Reseller" | "Platinum" | "Gold";
  messagesSent: number;
  creditsUsed: number;
  revenue: number;
  walletBalance: number;
  status: "active" | "inactive" | "blocked";
}

export interface NotificationItem {
  id: string;
  actor: string;
  action: string;
  subject: string;
  timeAgo: string;
  isUnread: boolean;
  targetView: DashboardView;
}

export interface SidebarNavItem {
  id: string;
  label: string;
  iconName:
    | "dashboard"
    | "clients"
    | "verification"
    | "routes"
    | "tiers"
    | "admins"
    | "server"
    | "billing"
    | "live-messages"
    | "requests"
    | "logs";
  hasDropdown?: boolean;
  targetView?: DashboardView;
}

export const ALL_CLIENTS_MULTIPLIER = 1.24;

export function formatCompactNumber(value: number, isCurrency = false): string {
  if (!Number.isFinite(value)) return "—";
  const formatted = new Intl.NumberFormat("en-US", {
    notation: Math.abs(value) >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 2,
    minimumFractionDigits: isCurrency && Math.abs(value) < 1000 ? 2 : 0,
  }).format(value);
  return `${isCurrency ? "Rs. " : ""}${formatted}`;
}

export function formatFullNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(value));
}

export const KPI_CARDS: KpiCardConfig[] = [
  {
    key: "credits",
    title: "SMS Credits Used",
    isCurrency: false,
    isInverted: true,
    targetView: "live-messages",
    detailText: (value) => `${formatFullNumber(value)} credits`,
    periods: {
      today: {
        value: 18420,
        changePercent: 9.4,
        sparkline: [
          { bucket: "08:00", value: 1250 },
          { bucket: "09:00", value: 1890 },
          { bucket: "10:00", value: 2420 },
          { bucket: "11:00", value: 2150 },
          { bucket: "12:00", value: 2680 },
          { bucket: "13:00", value: 2340 },
          { bucket: "14:00", value: 2790 },
          { bucket: "15:00", value: 2900 },
        ],
      },
      month: {
        value: 248650,
        changePercent: 12.1,
        sparkline: [
          { bucket: "Week 1", value: 38200 },
          { bucket: "Week 2", value: 44100 },
          { bucket: "Week 3", value: 52800 },
          { bucket: "Week 4", value: 49300 },
          { bucket: "Week 5", value: 64250 },
          { bucket: "Week 6", value: 58900 },
          { bucket: "Week 7", value: 71400 },
          { bucket: "Week 8", value: 82300 },
        ],
      },
      year: {
        value: 1352235,
        changePercent: 18.4,
        sparkline: [
          { bucket: "May 2026", value: 78400 },
          { bucket: "Jun 2026", value: 112600 },
          { bucket: "Jul 2026", value: 94200 },
          { bucket: "Aug 2026", value: 138900 },
          { bucket: "Sep 2026", value: 185400 },
          { bucket: "Oct 2026", value: 412500 },
          { bucket: "Nov 2026", value: 215600 },
          { bucket: "Dec 2026", value: 289400 },
        ],
      },
    },
  },
  {
    key: "messages",
    title: "Messages Sent",
    isCurrency: false,
    targetView: "live-messages",
    detailText: (value) => `${formatFullNumber(value)} messages`,
    periods: {
      today: {
        value: 12180,
        changePercent: 7.8,
        sparkline: [
          { bucket: "08:00", value: 840 },
          { bucket: "09:00", value: 1210 },
          { bucket: "10:00", value: 1580 },
          { bucket: "11:00", value: 1490 },
          { bucket: "12:00", value: 1720 },
          { bucket: "13:00", value: 1610 },
          { bucket: "14:00", value: 1830 },
          { bucket: "15:00", value: 1900 },
        ],
      },
      month: {
        value: 154320,
        changePercent: 11.6,
        sparkline: [
          { bucket: "Week 1", value: 24100 },
          { bucket: "Week 2", value: 28400 },
          { bucket: "Week 3", value: 33200 },
          { bucket: "Week 4", value: 31500 },
          { bucket: "Week 5", value: 39800 },
          { bucket: "Week 6", value: 36400 },
          { bucket: "Week 7", value: 44100 },
          { bucket: "Week 8", value: 49200 },
        ],
      },
      year: {
        value: 796910,
        changePercent: 14.2,
        sparkline: [
          { bucket: "May 2026", value: 46200 },
          { bucket: "Jun 2026", value: 68100 },
          { bucket: "Jul 2026", value: 57900 },
          { bucket: "Aug 2026", value: 82400 },
          { bucket: "Sep 2026", value: 109800 },
          { bucket: "Oct 2026", value: 245200 },
          { bucket: "Nov 2026", value: 128400 },
          { bucket: "Dec 2026", value: 164900 },
        ],
      },
    },
  },
  {
    key: "revenue",
    title: "Revenue",
    isCurrency: true,
    targetView: "clients",
    detailText: (_value, scope) =>
      `${scope === "all" ? "Paid all-client invoices" : "Paid direct-client invoices"} · excluding VAT`,
    periods: {
      today: {
        value: 24500,
        changePercent: 15.2,
        sparkline: [
          { bucket: "08:00", value: 1800 },
          { bucket: "09:00", value: 2400 },
          { bucket: "10:00", value: 3100 },
          { bucket: "11:00", value: 2700 },
          { bucket: "12:00", value: 3500 },
          { bucket: "13:00", value: 3200 },
          { bucket: "14:00", value: 3800 },
          { bucket: "15:00", value: 4000 },
        ],
      },
      month: {
        value: 286000,
        changePercent: 19.4,
        sparkline: [
          { bucket: "Week 1", value: 42000 },
          { bucket: "Week 2", value: 49000 },
          { bucket: "Week 3", value: 58000 },
          { bucket: "Week 4", value: 53000 },
          { bucket: "Week 5", value: 64000 },
          { bucket: "Week 6", value: 61000 },
          { bucket: "Week 7", value: 75000 },
          { bucket: "Week 8", value: 86000 },
        ],
      },
      year: {
        value: 1490000,
        changePercent: 22.6,
        sparkline: [
          { bucket: "May 2026", value: 88000 },
          { bucket: "Jun 2026", value: 118000 },
          { bucket: "Jul 2026", value: 105000 },
          { bucket: "Aug 2026", value: 146000 },
          { bucket: "Sep 2026", value: 192000 },
          { bucket: "Oct 2026", value: 348000 },
          { bucket: "Nov 2026", value: 224000 },
          { bucket: "Dec 2026", value: 269000 },
        ],
      },
    },
  },
  {
    key: "average_revenue",
    title: "Average Revenue",
    isCurrency: true,
    targetView: "clients",
    detailText: () => "Per paying client · excluding VAT",
    periods: {
      today: {
        value: 1850,
        changePercent: 4.5,
        sparkline: [
          { bucket: "08:00", value: 1100 },
          { bucket: "09:00", value: 1250 },
          { bucket: "10:00", value: 1480 },
          { bucket: "11:00", value: 1390 },
          { bucket: "12:00", value: 1620 },
          { bucket: "13:00", value: 1540 },
          { bucket: "14:00", value: 1710 },
          { bucket: "15:00", value: 1850 },
        ],
      },
      month: {
        value: 4120,
        changePercent: 6.3,
        sparkline: [
          { bucket: "Week 1", value: 2900 },
          { bucket: "Week 2", value: 3150 },
          { bucket: "Week 3", value: 3420 },
          { bucket: "Week 4", value: 3380 },
          { bucket: "Week 5", value: 3690 },
          { bucket: "Week 6", value: 3740 },
          { bucket: "Week 7", value: 3980 },
          { bucket: "Week 8", value: 4120 },
        ],
      },
      year: {
        value: 6220,
        changePercent: 8.1,
        sparkline: [
          { bucket: "May 2026", value: 3200 },
          { bucket: "Jun 2026", value: 3650 },
          { bucket: "Jul 2026", value: 3490 },
          { bucket: "Aug 2026", value: 4180 },
          { bucket: "Sep 2026", value: 4720 },
          { bucket: "Oct 2026", value: 6410 },
          { bucket: "Nov 2026", value: 5380 },
          { bucket: "Dec 2026", value: 6220 },
        ],
      },
    },
  },
];

export const OPERATIONS_BY_SCOPE: Record<ClientScope, OperationMetrics> = {
  direct: {
    walletBalance: 1900000,
    clientsTotal: 585,
    clientsActive: 209,
    clientsInactive: 317,
    clientsBlocked: 59,
    clientsAddedLast30Days: 205,
    pendingKycTotal: 199,
    kycAwaitingReview: 69,
    kycAwaitingCustomer: 130,
    pendingSenderIds: 2,
    messageRequests: 3,
  },
  all: {
    walletBalance: 2480000,
    clientsTotal: 1420,
    clientsActive: 612,
    clientsInactive: 698,
    clientsBlocked: 110,
    clientsAddedLast30Days: 418,
    pendingKycTotal: 264,
    kycAwaitingReview: 94,
    kycAwaitingCustomer: 170,
    pendingSenderIds: 5,
    messageRequests: 7,
  },
};

export const TRAFFIC_BY_PERIOD: Record<DashboardPeriod, TrafficBucket[]> = {
  year: [
    { bucket: "Feb-2026", ntc: 86000, ncell: 42000, other: 14000, revenue: 112000 },
    { bucket: "Mar-2026", ntc: 54000, ncell: 29000, other: 9000, revenue: 78000 },
    { bucket: "Apr-2026", ntc: 79000, ncell: 36000, other: 12000, revenue: 104000 },
    { bucket: "May-2026", ntc: 104000, ncell: 49000, other: 15000, revenue: 138000 },
    { bucket: "Jun-2026", ntc: 156000, ncell: 74000, other: 19000, revenue: 184000 },
    { bucket: "Jul-2026", ntc: 96000, ncell: 45000, other: 11000, revenue: 124000 },
    { bucket: "Aug-2026", ntc: 582000, ncell: 124000, other: 28000, revenue: 265000 },
    { bucket: "Sep-2026", ntc: 640000, ncell: 168000, other: 34000, revenue: 312000 },
    { bucket: "Oct-2026", ntc: 892000, ncell: 244000, other: 48000, revenue: 418000 },
    { bucket: "Nov-2026", ntc: 318000, ncell: 112000, other: 22000, revenue: 242000 },
    { bucket: "Dec-2026", ntc: 412000, ncell: 138000, other: 26000, revenue: 286000 },
  ],
  month: [
    { bucket: "Dec 1", ntc: 14200, ncell: 6800, other: 1400, revenue: 21500 },
    { bucket: "Dec 3", ntc: 18600, ncell: 8200, other: 1900, revenue: 28400 },
    { bucket: "Dec 5", ntc: 21400, ncell: 9400, other: 2100, revenue: 32900 },
    { bucket: "Dec 7", ntc: 16900, ncell: 7500, other: 1600, revenue: 24800 },
    { bucket: "Dec 9", ntc: 25800, ncell: 11200, other: 2400, revenue: 38200 },
    { bucket: "Dec 11", ntc: 29400, ncell: 12900, other: 2800, revenue: 44600 },
    { bucket: "Dec 13", ntc: 24100, ncell: 10400, other: 2100, revenue: 35900 },
    { bucket: "Dec 14", ntc: 32600, ncell: 14800, other: 3100, revenue: 49700 },
  ],
  today: [
    { bucket: "08:00", ntc: 1120, ncell: 480, other: 110, revenue: 1850 },
    { bucket: "09:00", ntc: 1640, ncell: 710, other: 160, revenue: 2620 },
    { bucket: "10:00", ntc: 2180, ncell: 920, other: 210, revenue: 3480 },
    { bucket: "11:00", ntc: 1940, ncell: 840, other: 180, revenue: 3120 },
    { bucket: "12:00", ntc: 2420, ncell: 1080, other: 240, revenue: 3940 },
    { bucket: "13:00", ntc: 2110, ncell: 960, other: 200, revenue: 3410 },
    { bucket: "14:00", ntc: 2690, ncell: 1190, other: 260, revenue: 4280 },
    { bucket: "15:00", ntc: 2840, ncell: 1250, other: 290, revenue: 4590 },
  ],
};

export const ROUTE_HEALTH_ROWS: RouteHealthRow[] = [
  {
    id: "awt-sms",
    name: "AWT SMS",
    status: "active",
    statusTone: "good",
    successRate: 99.8,
    assignedOrganizations: 184,
    carrier: "Multi-Carrier",
    latencyMs: 320,
  },
  {
    id: "ns-alert",
    name: "NS_ALERT",
    status: "active",
    statusTone: "good",
    successRate: 99.5,
    assignedOrganizations: 25,
    carrier: "NTC",
    latencyMs: 410,
  },
  {
    id: "at-alert",
    name: "AT_ALERT",
    status: "active",
    statusTone: "good",
    successRate: 99.7,
    assignedOrganizations: 314,
    carrier: "Ncell",
    latencyMs: 360,
  },
  {
    id: "aop-alert",
    name: "AOP_ALERT",
    status: "disabled",
    statusTone: "muted",
    successRate: null,
    assignedOrganizations: 1,
    carrier: "NTC",
    latencyMs: null,
  },
  {
    id: "green-alert",
    name: "GREEN_ALERT",
    status: "disabled",
    statusTone: "muted",
    successRate: null,
    assignedOrganizations: 1,
    carrier: "Ncell",
    latencyMs: null,
  },
  {
    id: "soaltee",
    name: "SOALTEE",
    status: "idle",
    statusTone: "muted",
    successRate: null,
    assignedOrganizations: 1,
    carrier: "Multi-Carrier",
    latencyMs: null,
  },
];

export const FINANCIAL_OVERVIEW_TILES: FinancialTile[] = [
  { label: "Today's Paid Invoices", value: 24500 },
  { label: "This Month", value: 286000 },
  { label: "This Year", value: 1490000 },
  { label: "Outstanding Invoices", value: 48200 },
];

export const WALLET_ACTIVITY_ROWS: WalletActivityRow[] = [
  { key: "topups", label: "Top-ups", amount: 52400, changePercent: 14.2 },
  { key: "sms-charges", label: "SMS charges", amount: 18420, changePercent: 8.6 },
  { key: "withdrawals", label: "Client withdrawals", amount: 0, changePercent: 0 },
];

export const ATTENTION_ITEMS: AttentionItem[] = [
  {
    key: "disabled-clients",
    label: "317 clients disabled",
    severity: "warning",
    targetView: "clients",
  },
  {
    key: "kyc-review",
    label: "69 KYC applications awaiting review",
    severity: "urgent",
    targetView: "clients",
  },
  {
    key: "sender-ids",
    label: "2 sender IDs awaiting approval",
    severity: "warning",
    targetView: "routes",
  },
];

export const LIVE_MESSAGES: LiveMessageItem[] = [
  {
    id: "msg-1",
    senderId: "NN_ALERT",
    recipient: "+977 9841•••821",
    carrier: "NTC",
    category: "OTP",
    preview: "Your NestPay verification code is 482913. Valid for 5 minutes.",
    status: "delivered",
    credits: 1,
    timestamp: "Just now",
  },
  {
    id: "msg-2",
    senderId: "AT_ALERT",
    recipient: "+977 9801•••419",
    carrier: "Ncell",
    category: "Transactional",
    preview: "Order #4821 confirmed. Rs. 2,450 paid via eSewa. Arriving Thu.",
    status: "delivered",
    credits: 1,
    timestamp: "12s ago",
  },
  {
    id: "msg-3",
    senderId: "AWT SMS",
    recipient: "+977 9851•••104",
    carrier: "NTC",
    category: "Promotional",
    preview: "Dashain flash sale starts now — 25% off nationwide delivery till 11 PM.",
    status: "delivered",
    credits: 2,
    timestamp: "38s ago",
  },
  {
    id: "msg-4",
    senderId: "NS_ALERT",
    recipient: "+977 9818•••952",
    carrier: "Ncell",
    category: "OTP",
    preview: "Use OTP 910442 to authorize your wallet top-up of Rs. 5,000.",
    status: "queued",
    credits: 1,
    timestamp: "1m ago",
  },
  {
    id: "msg-5",
    senderId: "NN_ALERT",
    recipient: "+977 9849•••630",
    carrier: "NTC",
    category: "Transactional",
    preview: "Appointment reminder: Dental Care Clinic Kathmandu tomorrow at 10:30 AM.",
    status: "delivered",
    credits: 1,
    timestamp: "2m ago",
  },
];

export const CLIENT_ACCOUNTS: ClientAccountRow[] = [
  {
    id: "cli-1",
    organizationName: "Himalayan FinTech Pvt. Ltd.",
    tier: "Enterprise",
    messagesSent: 248400,
    creditsUsed: 312900,
    revenue: 384000,
    walletBalance: 425000,
    status: "active",
  },
  {
    id: "cli-2",
    organizationName: "Kathmandu Mart Commerce",
    tier: "Platinum",
    messagesSent: 182100,
    creditsUsed: 245000,
    revenue: 294000,
    walletBalance: 196500,
    status: "active",
  },
  {
    id: "cli-3",
    organizationName: "Pokhara Travels & Tours",
    tier: "Gold",
    messagesSent: 96400,
    creditsUsed: 128400,
    revenue: 142000,
    walletBalance: 88200,
    status: "active",
  },
  {
    id: "cli-4",
    organizationName: "Everest Digital Reseller",
    tier: "Reseller",
    messagesSent: 164800,
    creditsUsed: 214500,
    revenue: 248000,
    walletBalance: 312000,
    status: "active",
  },
  {
    id: "cli-5",
    organizationName: "Lumbini MedCare Clinic",
    tier: "Gold",
    messagesSent: 42150,
    creditsUsed: 51900,
    revenue: 64500,
    walletBalance: 19400,
    status: "inactive",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    actor: "AT_ALERT",
    action: "reached",
    subject: "99.7% delivery rate on Ncell",
    timeAgo: "4m",
    isUnread: true,
    targetView: "routes",
  },
  {
    id: "notif-2",
    actor: "Himalayan FinTech",
    action: "topped up",
    subject: "Rs. 50,000 via eSewa",
    timeAgo: "18m",
    isUnread: true,
    targetView: "clients",
  },
  {
    id: "notif-3",
    actor: "Sender ID Queue",
    action: "received",
    subject: "2 dedicated route requests",
    timeAgo: "45m",
    isUnread: true,
    targetView: "routes",
  },
];

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  { id: "dashboard", label: "Dashboard", iconName: "dashboard", targetView: "dashboard" },
  {
    id: "clients",
    label: "Clients",
    iconName: "clients",
    hasDropdown: true,
    targetView: "clients",
  },
  {
    id: "verification",
    label: "Document Verification",
    iconName: "verification",
    hasDropdown: true,
  },
  { id: "routes", label: "Routes", iconName: "routes", hasDropdown: true, targetView: "routes" },
  { id: "tiers", label: "Tiers & Rates", iconName: "tiers", hasDropdown: true },
  { id: "admins", label: "Admins", iconName: "admins" },
  { id: "server", label: "Sending Server", iconName: "server", targetView: "routes" },
  { id: "billing", label: "Billing", iconName: "billing", hasDropdown: true },
  {
    id: "live-messages",
    label: "Live Messages",
    iconName: "live-messages",
    targetView: "live-messages",
  },
  { id: "requests", label: "Requests", iconName: "requests", hasDropdown: true },
  { id: "logs", label: "Logs", iconName: "logs", hasDropdown: true },
];

/* ------------------------------------------------------------------ client portal */

export interface ClientSidebarNavItem {
  id: string;
  label: string;
  iconName:
    | "dashboard"
    | "send-sms"
    | "templates"
    | "routes"
    | "url-shortener"
    | "contacts"
    | "users"
    | "sms-report"
    | "developers"
    | "billings";
  hasDropdown?: boolean;
  targetView?: ClientDashboardView;
}

export interface ClientSmsSentSnapshot {
  total: number;
  ntc: number;
  ncell: number;
  sparkline: SparklinePoint[];
}

export interface ClientAmountSnapshot {
  value: number;
  sparkline: SparklinePoint[];
}

export interface ClientSenderIdItem {
  id: string;
  senderId: string;
  type: "Shared" | "Dedicated";
  status: "Active" | "Pending";
  carrierSupport: string;
  badgeColor: string;
}

export interface ClientWeeklyBucket {
  day: string;
  ntc: number;
  ncell: number;
  other: number;
  credits: number;
  amount: number;
}

export interface ClientUsageSegment {
  label: string;
  description: string;
  percent: number;
  messages: number;
  color: string;
}

export interface ClientTemplateItem {
  id: string;
  name: string;
  category: "OTP" | "Transactional" | "Promotional";
  status: "Approved" | "Pending";
  content: string;
  characters: number;
}

export interface ClientContactGroup {
  id: string;
  name: string;
  membersCount: number;
  lastCampaign: string;
}

export interface ClientContactIndividual {
  id: string;
  name: string;
  phone: string;
  carrier: "NTC" | "Ncell";
  group: string;
}

export interface ClientNotificationItem {
  id: string;
  actor: string;
  action: string;
  subject: string;
  timeAgo: string;
  isUnread: boolean;
  targetView: ClientDashboardView;
}

export const CLIENT_SIDEBAR_NAV_ITEMS: ClientSidebarNavItem[] = [
  { id: "client-dashboard", label: "Dashboard", iconName: "dashboard", targetView: "dashboard" },
  { id: "client-send-sms", label: "Send SMS", iconName: "send-sms", targetView: "send-sms" },
  { id: "client-templates", label: "Templates", iconName: "templates", targetView: "templates" },
  { id: "client-routes", label: "Routes", iconName: "routes", targetView: "routes" },
  { id: "client-shortener", label: "URL Shortener", iconName: "url-shortener" },
  { id: "client-contacts", label: "Contacts", iconName: "contacts", targetView: "contacts" },
  { id: "client-users", label: "Users", iconName: "users", hasDropdown: true },
  { id: "client-report", label: "SMS Report", iconName: "sms-report", hasDropdown: true },
  { id: "client-developers", label: "Developers", iconName: "developers", hasDropdown: true },
  { id: "client-billings", label: "Billings", iconName: "billings", hasDropdown: true },
];

export const CLIENT_WALLET_SUMMARY = {
  walletBalance: 353981.73,
  compactBalance: "Rs. 353.98K",
  formattedBalance: "Rs. 353,981.73",
  availableCredits: 707960,
  compactCredits: "707.96K",
};

export const CLIENT_SMS_SENT_BY_PERIOD: Record<ClientSmsPeriod, ClientSmsSentSnapshot> = {
  today: {
    total: 184,
    ntc: 118,
    ncell: 66,
    sparkline: [
      { bucket: "08:00", value: 14 },
      { bucket: "09:00", value: 22 },
      { bucket: "10:00", value: 28 },
      { bucket: "11:00", value: 19 },
      { bucket: "12:00", value: 26 },
      { bucket: "13:00", value: 24 },
      { bucket: "14:00", value: 25 },
      { bucket: "15:00", value: 26 },
    ],
  },
  month: {
    total: 2410,
    ntc: 1520,
    ncell: 890,
    sparkline: [
      { bucket: "Week 1", value: 210 },
      { bucket: "Week 2", value: 260 },
      { bucket: "Week 3", value: 290 },
      { bucket: "Week 4", value: 310 },
      { bucket: "Week 5", value: 330 },
      { bucket: "Week 6", value: 315 },
      { bucket: "Week 7", value: 345 },
      { bucket: "Week 8", value: 350 },
    ],
  },
  year: {
    total: 14280,
    ntc: 9140,
    ncell: 5140,
    sparkline: [
      { bucket: "May 2026", value: 980 },
      { bucket: "Jun 2026", value: 1240 },
      { bucket: "Jul 2026", value: 1380 },
      { bucket: "Aug 2026", value: 1620 },
      { bucket: "Sep 2026", value: 1890 },
      { bucket: "Oct 2026", value: 2680 },
      { bucket: "Nov 2026", value: 2120 },
      { bucket: "Dec 2026", value: 2370 },
    ],
  },
  overall: {
    total: 42890,
    ntc: 27610,
    ncell: 15280,
    sparkline: [
      { bucket: "Q1 2025", value: 3200 },
      { bucket: "Q2 2025", value: 4100 },
      { bucket: "Q3 2025", value: 4950 },
      { bucket: "Q4 2025", value: 5600 },
      { bucket: "Q1 2026", value: 5820 },
      { bucket: "Q2 2026", value: 6140 },
      { bucket: "Q3 2026", value: 6420 },
      { bucket: "Q4 2026", value: 6660 },
    ],
  },
};

export const CLIENT_AMOUNT_SPENT_BY_PERIOD: Record<DashboardPeriod, ClientAmountSnapshot> = {
  today: {
    value: 184,
    sparkline: [
      { bucket: "08:00", value: 14 },
      { bucket: "09:00", value: 20 },
      { bucket: "10:00", value: 28 },
      { bucket: "11:00", value: 22 },
      { bucket: "12:00", value: 25 },
      { bucket: "13:00", value: 23 },
      { bucket: "14:00", value: 24 },
      { bucket: "15:00", value: 28 },
    ],
  },
  month: {
    value: 2410,
    sparkline: [
      { bucket: "Week 1", value: 220 },
      { bucket: "Week 2", value: 250 },
      { bucket: "Week 3", value: 280 },
      { bucket: "Week 4", value: 300 },
      { bucket: "Week 5", value: 320 },
      { bucket: "Week 6", value: 330 },
      { bucket: "Week 7", value: 350 },
      { bucket: "Week 8", value: 360 },
    ],
  },
  year: {
    value: 14280,
    sparkline: [
      { bucket: "May 2026", value: 1020 },
      { bucket: "Jun 2026", value: 1290 },
      { bucket: "Jul 2026", value: 1410 },
      { bucket: "Aug 2026", value: 1680 },
      { bucket: "Sep 2026", value: 1920 },
      { bucket: "Oct 2026", value: 2540 },
      { bucket: "Nov 2026", value: 2140 },
      { bucket: "Dec 2026", value: 2280 },
    ],
  },
};

export const CLIENT_CREDITS_USED_BY_PERIOD: Record<DashboardPeriod, ClientAmountSnapshot> = {
  today: {
    value: 246,
    sparkline: [
      { bucket: "08:00", value: 18 },
      { bucket: "09:00", value: 26 },
      { bucket: "10:00", value: 36 },
      { bucket: "11:00", value: 29 },
      { bucket: "12:00", value: 34 },
      { bucket: "13:00", value: 31 },
      { bucket: "14:00", value: 35 },
      { bucket: "15:00", value: 37 },
    ],
  },
  month: {
    value: 3120,
    sparkline: [
      { bucket: "Week 1", value: 290 },
      { bucket: "Week 2", value: 330 },
      { bucket: "Week 3", value: 370 },
      { bucket: "Week 4", value: 390 },
      { bucket: "Week 5", value: 420 },
      { bucket: "Week 6", value: 410 },
      { bucket: "Week 7", value: 445 },
      { bucket: "Week 8", value: 465 },
    ],
  },
  year: {
    value: 18420,
    sparkline: [
      { bucket: "May 2026", value: 1320 },
      { bucket: "Jun 2026", value: 1640 },
      { bucket: "Jul 2026", value: 1810 },
      { bucket: "Aug 2026", value: 2140 },
      { bucket: "Sep 2026", value: 2460 },
      { bucket: "Oct 2026", value: 3320 },
      { bucket: "Nov 2026", value: 2740 },
      { bucket: "Dec 2026", value: 2990 },
    ],
  },
};

export const CLIENT_ACCOUNT_STATS = {
  smsRate: "Rs 0.50",
  individualsCount: 9,
  groupsCount: 3,
  unpaidInvoicesAmount: 69605.84,
  formattedUnpaidInvoices: "Rs. 69,605.84",
  totalUsers: 1,
  ownersCount: 1,
  membersCount: 0,
};

export const CLIENT_SENDER_IDS: ClientSenderIdItem[] = [
  {
    id: "sid-ns-alert",
    senderId: "NS_ALERT",
    type: "Shared",
    status: "Active",
    carrierSupport: "NTC & Ncell",
    badgeColor: "bg-emerald-500",
  },
  {
    id: "sid-ns-demo",
    senderId: "NS_DEMO",
    type: "Dedicated",
    status: "Pending",
    carrierSupport: "NTC & Ncell",
    badgeColor: "bg-indigo-500",
  },
  {
    id: "sid-the-demo",
    senderId: "THE_DEMO",
    type: "Dedicated",
    status: "Pending",
    carrierSupport: "NTC Only",
    badgeColor: "bg-orange-400",
  },
];

export const CLIENT_KYC_ROWS = [
  { label: "Name", value: "Admin Prasad" },
  { label: "Citizenship No.", value: "23-23-23-12345" },
  { label: "Registration No.", value: "12345/345/345" },
  { label: "PAN No.", value: "987654321" },
  { label: "National ID No.", value: "345-345-345-1" },
];

export const CLIENT_ACCOUNT_MANAGER = {
  name: "Bristi Maharjan",
  phone: "9841538869",
  email: "bristi@nestnepal.com.np",
};

export const CLIENT_WEEKLY_ANALYSIS: ClientWeeklyBucket[] = [
  { day: "Sun", ntc: 180, ncell: 95, other: 20, credits: 340, amount: 170 },
  { day: "Mon", ntc: 310, ncell: 165, other: 35, credits: 580, amount: 290 },
  { day: "Tue", ntc: 270, ncell: 140, other: 28, credits: 510, amount: 255 },
  { day: "Wed", ntc: 390, ncell: 210, other: 42, credits: 720, amount: 360 },
  { day: "Thu", ntc: 340, ncell: 180, other: 30, credits: 620, amount: 310 },
  { day: "Fri", ntc: 420, ncell: 230, other: 48, credits: 790, amount: 395 },
  { day: "Sat", ntc: 245, ncell: 120, other: 22, credits: 440, amount: 220 },
];

export const CLIENT_QUICK_STATS_BY_PERIOD: Record<
  "month" | "year",
  {
    messagesSent: number;
    creditsUsed: number;
    amountSpent: number;
    avgCostPerCredit: string;
    sendSuccessRate: string;
  }
> = {
  month: {
    messagesSent: 2410,
    creditsUsed: 3120,
    amountSpent: 2410,
    avgCostPerCredit: "Rs. 0.50",
    sendSuccessRate: "99.4%",
  },
  year: {
    messagesSent: 14280,
    creditsUsed: 18420,
    amountSpent: 14280,
    avgCostPerCredit: "Rs. 0.50",
    sendSuccessRate: "99.6%",
  },
};

export const CLIENT_USAGE_BREAKDOWN: ClientUsageSegment[] = [
  {
    label: "1 Segment (Single SMS)",
    description: "Up to 160 English chars (70 Nepali/Unicode) · Uses 1 credit per recipient",
    percent: 72,
    messages: 10282,
    color: "#2196f3",
  },
  {
    label: "2 Segments",
    description: "161–306 English chars (71–134 Nepali/Unicode) · Uses 2 credits per recipient",
    percent: 21,
    messages: 2999,
    color: "#8b5cf6",
  },
  {
    label: "3 Segments",
    description: "307–459 English chars (135–201 Nepali/Unicode) · Uses 3 credits per recipient",
    percent: 7,
    messages: 999,
    color: "#ffb45b",
  },
];

export const CLIENT_TEMPLATES: ClientTemplateItem[] = [
  {
    id: "tpl-otp",
    name: "Login OTP Verification",
    category: "OTP",
    status: "Approved",
    content: "Your NestSMS verification code is {{otp}}. Valid for 5 minutes. Do not share.",
    characters: 78,
  },
  {
    id: "tpl-order",
    name: "Order Confirmation Alert",
    category: "Transactional",
    status: "Approved",
    content: "Order #{{order_id}} confirmed! Rs. {{amount}} received. Tracking link sent shortly.",
    characters: 86,
  },
  {
    id: "tpl-wallet",
    name: "Wallet Top-up Receipt",
    category: "Transactional",
    status: "Approved",
    content: "Thank you! Rs. {{amount}} has been credited to your account via eSewa.",
    characters: 73,
  },
  {
    id: "tpl-promo",
    name: "Dashain Flash Sale",
    category: "Promotional",
    status: "Pending",
    content: "Dashain Offer: Enjoy 25% off across all plans with code FESTIVE25 until midnight.",
    characters: 84,
  },
];

export const CLIENT_CONTACT_GROUPS: ClientContactGroup[] = [
  { id: "grp-vip", name: "VIP Customers", membersCount: 4, lastCampaign: "2d ago" },
  { id: "grp-ktm", name: "Kathmandu Valley", membersCount: 3, lastCampaign: "5d ago" },
  { id: "grp-staff", name: "Internal QA Team", membersCount: 2, lastCampaign: "Yesterday" },
];

export const CLIENT_CONTACT_INDIVIDUALS: ClientContactIndividual[] = [
  {
    id: "ind-1",
    name: "Aarav Shrestha",
    phone: "+977 9841•••210",
    carrier: "NTC",
    group: "VIP Customers",
  },
  {
    id: "ind-2",
    name: "Sita Gurung",
    phone: "+977 9801•••845",
    carrier: "Ncell",
    group: "VIP Customers",
  },
  {
    id: "ind-3",
    name: "Bikash Adhikari",
    phone: "+977 9851•••392",
    carrier: "NTC",
    group: "Kathmandu Valley",
  },
  {
    id: "ind-4",
    name: "Nisha Tamang",
    phone: "+977 9818•••504",
    carrier: "Ncell",
    group: "Kathmandu Valley",
  },
  {
    id: "ind-5",
    name: "Rohan Thapa",
    phone: "+977 9849•••771",
    carrier: "NTC",
    group: "Internal QA Team",
  },
];

export const CLIENT_NOTIFICATIONS: ClientNotificationItem[] = [
  {
    id: "cn-1",
    actor: "NS_ALERT",
    action: "is active on",
    subject: "NTC & Ncell shared gateway",
    timeAgo: "10m",
    isUnread: true,
    targetView: "routes",
  },
  {
    id: "cn-2",
    actor: "Login OTP Verification",
    action: "template",
    subject: "approved for instant sending",
    timeAgo: "1h",
    isUnread: true,
    targetView: "templates",
  },
  {
    id: "cn-3",
    actor: "VIP Customers",
    action: "group synced",
    subject: "with 4 verified contacts",
    timeAgo: "3h",
    isUnread: false,
    targetView: "contacts",
  },
];
