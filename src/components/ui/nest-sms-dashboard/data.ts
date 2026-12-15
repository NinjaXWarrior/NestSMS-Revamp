export type DashboardPortal = "reseller" | "client";
export type DashboardPeriod = "today" | "month" | "year";
export type DashboardView = "dashboard" | "live-messages" | "routes" | "clients";
export type ResellerRoutesTab = "shared" | "dedicated";
export type ResellerClientsTab = "business" | "reseller";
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
  date: string;
  organization: string;
  recipient: string;
  senderId: string;
  carrier: "NTC" | "Ncell";
  category: "OTP" | "Transactional" | "Promotional";
  preview: string;
  status: "sent" | "pending" | "scheduled" | "failed";
  credits: number;
  cost: number;
}

export interface ResellerSharedRouteRow {
  id: string;
  senderId: string;
  status: "Active" | "Inactive";
  createdAt: string;
  isDefault: boolean;
}

export interface ResellerDedicatedRouteRow {
  id: string;
  clientOrganization: string;
  senderId: string;
  allocation: string;
  status: "Active" | "Pending";
  createdAt: string;
}

export interface ResellerClientRow {
  id: number;
  companyName: string;
  firstName: string;
  lastName: string;
  email: string;
  rate: number;
  creditsLabel: string;
  balanceLabel?: string;
  createdAt: string;
  status: "Verified" | "Unverified";
}

export type SidebarSubIconName =
  | "shared"
  | "dedicated"
  | "file"
  | "key"
  | "book"
  | "webhook"
  | "wallet"
  | "send"
  | "layers"
  | "calendar"
  | "users"
  | "link"
  | "chart"
  | "shield"
  | "message"
  | "archive";

export interface SidebarSubNavItem {
  id: string;
  label: string;
  iconName: SidebarSubIconName;
  targetView?: DashboardView;
  subTab?: ResellerRoutesTab | ResellerClientsTab;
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
    | "developers"
    | "billing"
    | "sms-report"
    | "live-messages"
    | "requests"
    | "logs";
  hasDropdown?: boolean;
  targetView?: DashboardView;
  subItems?: SidebarSubNavItem[];
}

export interface ResellerWalletBalance {
  walletBalance: string;
  creditsBalance: string;
}

export interface ResellerDisclosureInfo {
  companyName: string;
  smsRate: string;
  kycName: string;
  kycEmail: string;
  accountManagerName: string;
  accountManagerPhone: string;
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

export const RESELLER_WALLET_BALANCE: ResellerWalletBalance = {
  walletBalance: "Rs. 144,667.56",
  creditsBalance: "144,667",
};

export const RESELLER_DISCLOSURE: ResellerDisclosureInfo = {
  companyName: "Nest Partner Nepal",
  smsRate: "Rs. 0.75 Per SMS",
  kycName: "Nest Partner Nepal Pvt. Ltd.",
  kycEmail: "reseller@nestpartner.com.np",
  accountManagerName: "Aarav Shrestha",
  accountManagerPhone: "+977 9851-234-567",
};

export const KPI_CARDS: KpiCardConfig[] = [
  {
    key: "credits",
    title: "SMS Credits",
    isCurrency: false,
    isInverted: true,
    targetView: "live-messages",
    detailText: (value) => `${formatFullNumber(value)} credits`,
    periods: {
      today: {
        value: 4820,
        changePercent: 9.4,
        sparkline: [
          { bucket: "08:00", value: 320 },
          { bucket: "09:00", value: 490 },
          { bucket: "10:00", value: 640 },
          { bucket: "11:00", value: 560 },
          { bucket: "12:00", value: 710 },
          { bucket: "13:00", value: 620 },
          { bucket: "14:00", value: 730 },
          { bucket: "15:00", value: 750 },
        ],
      },
      month: {
        value: 62450,
        changePercent: 12.1,
        sparkline: [
          { bucket: "Week 1", value: 9400 },
          { bucket: "Week 2", value: 11200 },
          { bucket: "Week 3", value: 13600 },
          { bucket: "Week 4", value: 12450 },
          { bucket: "Week 5", value: 15800 },
          { bucket: "Week 6", value: 14900 },
          { bucket: "Week 7", value: 17800 },
          { bucket: "Week 8", value: 20400 },
        ],
      },
      year: {
        value: 384920,
        changePercent: 18.4,
        sparkline: [
          { bucket: "May 2026", value: 22400 },
          { bucket: "Jun 2026", value: 31800 },
          { bucket: "Jul 2026", value: 27900 },
          { bucket: "Aug 2026", value: 39400 },
          { bucket: "Sep 2026", value: 52600 },
          { bucket: "Oct 2026", value: 76800 },
          { bucket: "Nov 2026", value: 61200 },
          { bucket: "Dec 2026", value: 72820 },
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
        value: 3410,
        changePercent: 7.8,
        sparkline: [
          { bucket: "08:00", value: 230 },
          { bucket: "09:00", value: 340 },
          { bucket: "10:00", value: 450 },
          { bucket: "11:00", value: 410 },
          { bucket: "12:00", value: 490 },
          { bucket: "13:00", value: 440 },
          { bucket: "14:00", value: 510 },
          { bucket: "15:00", value: 540 },
        ],
      },
      month: {
        value: 44280,
        changePercent: 11.6,
        sparkline: [
          { bucket: "Week 1", value: 6800 },
          { bucket: "Week 2", value: 7900 },
          { bucket: "Week 3", value: 9400 },
          { bucket: "Week 4", value: 8900 },
          { bucket: "Week 5", value: 11280 },
          { bucket: "Week 6", value: 10400 },
          { bucket: "Week 7", value: 12600 },
          { bucket: "Week 8", value: 14100 },
        ],
      },
      year: {
        value: 268450,
        changePercent: 14.2,
        sparkline: [
          { bucket: "May 2026", value: 16200 },
          { bucket: "Jun 2026", value: 22400 },
          { bucket: "Jul 2026", value: 19800 },
          { bucket: "Aug 2026", value: 27900 },
          { bucket: "Sep 2026", value: 36400 },
          { bucket: "Oct 2026", value: 53800 },
          { bucket: "Nov 2026", value: 42900 },
          { bucket: "Dec 2026", value: 49050 },
        ],
      },
    },
  },
  {
    key: "revenue",
    title: "Revenue",
    isCurrency: true,
    targetView: "clients",
    detailText: () => "Paid client invoices · excluding VAT",
    periods: {
      today: {
        value: 18400,
        changePercent: 15.2,
        sparkline: [
          { bucket: "08:00", value: 1400 },
          { bucket: "09:00", value: 1900 },
          { bucket: "10:00", value: 2400 },
          { bucket: "11:00", value: 2100 },
          { bucket: "12:00", value: 2650 },
          { bucket: "13:00", value: 2350 },
          { bucket: "14:00", value: 2750 },
          { bucket: "15:00", value: 2850 },
        ],
      },
      month: {
        value: 315960,
        changePercent: 19.4,
        sparkline: [
          { bucket: "Week 1", value: 28400 },
          { bucket: "Week 2", value: 33200 },
          { bucket: "Week 3", value: 38600 },
          { bucket: "Week 4", value: 35900 },
          { bucket: "Week 5", value: 42800 },
          { bucket: "Week 6", value: 41200 },
          { bucket: "Week 7", value: 46500 },
          { bucket: "Week 8", value: 49360 },
        ],
      },
      year: {
        value: 1842000,
        changePercent: 22.6,
        sparkline: [
          { bucket: "May 2026", value: 118000 },
          { bucket: "Jun 2026", value: 148000 },
          { bucket: "Jul 2026", value: 132000 },
          { bucket: "Aug 2026", value: 184000 },
          { bucket: "Sep 2026", value: 238000 },
          { bucket: "Oct 2026", value: 382000 },
          { bucket: "Nov 2026", value: 298000 },
          { bucket: "Dec 2026", value: 342000 },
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
        value: 4600,
        changePercent: 4.5,
        sparkline: [
          { bucket: "08:00", value: 2800 },
          { bucket: "09:00", value: 3100 },
          { bucket: "10:00", value: 3650 },
          { bucket: "11:00", value: 3400 },
          { bucket: "12:00", value: 3950 },
          { bucket: "13:00", value: 3820 },
          { bucket: "14:00", value: 4250 },
          { bucket: "15:00", value: 4600 },
        ],
      },
      month: {
        value: 15798,
        changePercent: 6.3,
        sparkline: [
          { bucket: "Week 1", value: 11200 },
          { bucket: "Week 2", value: 12100 },
          { bucket: "Week 3", value: 13200 },
          { bucket: "Week 4", value: 12900 },
          { bucket: "Week 5", value: 14100 },
          { bucket: "Week 6", value: 14500 },
          { bucket: "Week 7", value: 15200 },
          { bucket: "Week 8", value: 15798 },
        ],
      },
      year: {
        value: 28450,
        changePercent: 8.1,
        sparkline: [
          { bucket: "May 2026", value: 16400 },
          { bucket: "Jun 2026", value: 18200 },
          { bucket: "Jul 2026", value: 17600 },
          { bucket: "Aug 2026", value: 20500 },
          { bucket: "Sep 2026", value: 22900 },
          { bucket: "Oct 2026", value: 27400 },
          { bucket: "Nov 2026", value: 25800 },
          { bucket: "Dec 2026", value: 28450 },
        ],
      },
    },
  },
];

export const OPERATIONS_BY_SCOPE: Record<ClientScope, OperationMetrics> = {
  direct: {
    walletBalance: 315960,
    clientsTotal: 42,
    clientsActive: 34,
    clientsInactive: 6,
    clientsBlocked: 2,
    clientsAddedLast30Days: 9,
    pendingKycTotal: 4,
    kycAwaitingReview: 2,
    kycAwaitingCustomer: 2,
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
  { label: "Today's Paid Invoices", value: 18400 },
  { label: "This Month", value: 315960 },
  { label: "This Year", value: 1842000 },
  { label: "Outstanding Invoices", value: 24500 },
];

export const WALLET_ACTIVITY_ROWS: WalletActivityRow[] = [
  { key: "topups", label: "Client top-ups", amount: 38400, changePercent: 14.2 },
  { key: "sms-charges", label: "SMS charges", amount: 12650, changePercent: 8.6 },
  { key: "withdrawals", label: "Client withdrawals", amount: 0, changePercent: 0 },
];

export const ATTENTION_ITEMS: AttentionItem[] = [
  {
    key: "disabled-clients",
    label: "6 direct clients inactive",
    severity: "warning",
    targetView: "clients",
  },
  {
    key: "kyc-review",
    label: "2 KYC applications awaiting review",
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
    date: "Dec 15, 09:51 AM",
    organization: "Himalayan FinTech Pvt. Ltd.",
    recipient: "+977 9841•••821",
    senderId: "HIMALAYA",
    carrier: "NTC",
    category: "OTP",
    preview: "Your NestPay verification code is 482913. Valid for 5 minutes.",
    status: "sent",
    credits: 1,
    cost: 0.75,
  },
  {
    id: "msg-2",
    date: "Dec 15, 09:49 AM",
    organization: "Kathmandu Mart Commerce",
    recipient: "+977 9801•••419",
    senderId: "KTM_MART",
    carrier: "Ncell",
    category: "Transactional",
    preview: "Order #4821 confirmed. Rs. 2,450 paid via eSewa. Arriving Thu.",
    status: "sent",
    credits: 1,
    cost: 0.75,
  },
  {
    id: "msg-3",
    date: "Dec 15, 09:46 AM",
    organization: "Pokhara Travels & Tours",
    recipient: "+977 9851•••104",
    senderId: "NS_ALERT",
    carrier: "NTC",
    category: "Promotional",
    preview: "Winter Pokhara package starts at Rs. 8,999 — book before Dec 25.",
    status: "sent",
    credits: 2,
    cost: 1.5,
  },
  {
    id: "msg-4",
    date: "Dec 15, 09:43 AM",
    organization: "Everest Digital Reseller",
    recipient: "+977 9818•••952",
    senderId: "AT_ALERT",
    carrier: "Ncell",
    category: "OTP",
    preview: "Use OTP 910442 to authorize your reseller wallet top-up.",
    status: "pending",
    credits: 1,
    cost: 0.75,
  },
  {
    id: "msg-5",
    date: "Dec 15, 10:30 AM",
    organization: "Lumbini MedCare Clinic",
    recipient: "+977 9849•••630",
    senderId: "NS_ALERT",
    carrier: "NTC",
    category: "Transactional",
    preview: "Appointment reminder: Dr. Sharma consultation tomorrow at 10:30 AM.",
    status: "scheduled",
    credits: 1,
    cost: 0.75,
  },
  {
    id: "msg-6",
    date: "Dec 15, 09:38 AM",
    organization: "Kathmandu Mart Commerce",
    recipient: "+977 9808•••112",
    senderId: "AT_ALERT",
    carrier: "Ncell",
    category: "OTP",
    preview: "Invalid subscriber number format reported by carrier gateway.",
    status: "failed",
    credits: 0,
    cost: 0,
  },
];

export const RESELLER_SHARED_ROUTES: ResellerSharedRouteRow[] = [
  { id: "sr-1", senderId: "NS_ALERT", status: "Active", createdAt: "Nov 4, 2026", isDefault: true },
  {
    id: "sr-2",
    senderId: "AT_ALERT",
    status: "Active",
    createdAt: "Feb 19, 2026",
    isDefault: false,
  },
  {
    id: "sr-3",
    senderId: "AWT_SMS",
    status: "Active",
    createdAt: "Jan 12, 2026",
    isDefault: false,
  },
  {
    id: "sr-4",
    senderId: "NN_ALERT",
    status: "Active",
    createdAt: "Oct 8, 2026",
    isDefault: false,
  },
];

export const RESELLER_DEDICATED_ROUTES: ResellerDedicatedRouteRow[] = [
  {
    id: "dr-1",
    clientOrganization: "Himalayan FinTech Pvt. Ltd.",
    senderId: "HIMALAYA",
    allocation: "NTC + Ncell",
    status: "Active",
    createdAt: "Nov 18, 2026",
  },
  {
    id: "dr-2",
    clientOrganization: "Kathmandu Mart Commerce",
    senderId: "KTM_MART",
    allocation: "NTC + Ncell",
    status: "Active",
    createdAt: "Oct 29, 2026",
  },
  {
    id: "dr-3",
    clientOrganization: "Pokhara Travels & Tours",
    senderId: "PKR_TRIP",
    allocation: "NTC Dedicated",
    status: "Pending",
    createdAt: "Dec 12, 2026",
  },
  {
    id: "dr-4",
    clientOrganization: "Lumbini MedCare Clinic",
    senderId: "LUMBINI",
    allocation: "Ncell Dedicated",
    status: "Pending",
    createdAt: "Dec 14, 2026",
  },
];

export const RESELLER_BUSINESS_CLIENTS: ResellerClientRow[] = [
  {
    id: 963,
    companyName: "Himalayan FinTech Pvt. Ltd.",
    firstName: "Suman",
    lastName: "Adhikari",
    email: "ops@himalayanfintech.com.np",
    rate: 0.56,
    creditsLabel: "23.05K",
    balanceLabel: "12.91K",
    createdAt: "11/18/2026",
    status: "Verified",
  },
  {
    id: 958,
    companyName: "Kathmandu Mart Commerce",
    firstName: "Pratiksha",
    lastName: "Karki",
    email: "alerts@ktmmart.com.np",
    rate: 0.6,
    creditsLabel: "18.40K",
    balanceLabel: "11.04K",
    createdAt: "11/04/2026",
    status: "Verified",
  },
  {
    id: 942,
    companyName: "Pokhara Travels & Tours",
    firstName: "Rohan",
    lastName: "Gurung",
    email: "bookings@pokharatravels.np",
    rate: 0.65,
    creditsLabel: "9.82K",
    balanceLabel: "6.38K",
    createdAt: "10/22/2026",
    status: "Unverified",
  },
  {
    id: 919,
    companyName: "Lumbini MedCare Clinic",
    firstName: "Nisha",
    lastName: "Poudel",
    email: "care@lumbinimed.com.np",
    rate: 0.72,
    creditsLabel: "4.20K",
    balanceLabel: "3.02K",
    createdAt: "10/09/2026",
    status: "Unverified",
  },
];

export const RESELLER_SUB_RESELLERS: ResellerClientRow[] = [
  {
    id: 1147,
    companyName: "Everest Digital Reseller",
    firstName: "Ram",
    lastName: "Thapa",
    email: "ram@everestdigital.com.np",
    rate: 0.6,
    creditsLabel: "124.50K",
    balanceLabel: "74.70K",
    createdAt: "12/04/2026",
    status: "Verified",
  },
  {
    id: 1146,
    companyName: "Wright Wilkins Trading",
    firstName: "Stephen",
    lastName: "House",
    email: "sms@wrightwilkins.com",
    rate: 0.56,
    creditsLabel: "0.00",
    createdAt: "12/04/2026",
    status: "Unverified",
  },
  {
    id: 964,
    companyName: "Hamilton Marks Inc",
    firstName: "Amanda",
    lastName: "Sandoval",
    email: "billing@hamiltonmarks.com",
    rate: 0.56,
    creditsLabel: "541.16K",
    balanceLabel: "303.05K",
    createdAt: "11/18/2026",
    status: "Unverified",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    actor: "Himalayan FinTech",
    action: "topped up",
    subject: "Rs. 50,000 into reseller wallet",
    timeAgo: "6m",
    isUnread: true,
    targetView: "clients",
  },
  {
    id: "notif-2",
    actor: "Sender ID Queue",
    action: "received",
    subject: "2 dedicated route approvals pending",
    timeAgo: "24m",
    isUnread: true,
    targetView: "routes",
  },
  {
    id: "notif-3",
    actor: "AT_ALERT",
    action: "reached",
    subject: "99.7% delivery rate on Ncell",
    timeAgo: "45m",
    isUnread: false,
    targetView: "routes",
  },
];

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  { id: "dashboard", label: "Dashboard", iconName: "dashboard", targetView: "dashboard" },
  {
    id: "clients",
    label: "Client",
    iconName: "clients",
    hasDropdown: true,
    targetView: "clients",
    subItems: [
      {
        id: "clients-business",
        label: "Business",
        iconName: "shared",
        targetView: "clients",
        subTab: "business",
      },
      {
        id: "clients-reseller",
        label: "Reseller",
        iconName: "dedicated",
        targetView: "clients",
        subTab: "reseller",
      },
    ],
  },
  { id: "admins", label: "Admins", iconName: "admins" },
  {
    id: "verification",
    label: "Document Verification",
    iconName: "verification",
    hasDropdown: true,
    subItems: [
      { id: "verif-kyc", label: "KYC Management", iconName: "shield" },
      { id: "verif-agreements", label: "Signed Agreements", iconName: "file" },
    ],
  },
  {
    id: "routes",
    label: "Routes",
    iconName: "routes",
    hasDropdown: true,
    targetView: "routes",
    subItems: [
      {
        id: "routes-shared",
        label: "Shared",
        iconName: "shared",
        targetView: "routes",
        subTab: "shared",
      },
      {
        id: "routes-dedicated",
        label: "Dedicated",
        iconName: "dedicated",
        targetView: "routes",
        subTab: "dedicated",
      },
    ],
  },
  { id: "tiers", label: "Tier Management", iconName: "tiers" },
  {
    id: "developers",
    label: "Developers",
    iconName: "developers",
    hasDropdown: true,
    subItems: [
      { id: "dev-token", label: "API Token", iconName: "key" },
      { id: "dev-docs", label: "API Docs", iconName: "book" },
      { id: "dev-webhooks", label: "Webhooks", iconName: "webhook" },
      { id: "dev-wh-docs", label: "Webhook Docs", iconName: "book" },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    iconName: "billing",
    hasDropdown: true,
    subItems: [
      { id: "bill-tx", label: "Transactions", iconName: "wallet" },
      { id: "bill-inv", label: "Invoices", iconName: "file" },
    ],
  },
  {
    id: "sms-report",
    label: "SMS Report",
    iconName: "sms-report",
    hasDropdown: true,
    subItems: [
      { id: "rep-messages", label: "Messages", iconName: "send" },
      { id: "rep-campaigns", label: "Campaigns", iconName: "layers" },
    ],
  },
  {
    id: "live-messages",
    label: "Live Messages",
    iconName: "live-messages",
    targetView: "live-messages",
  },
  {
    id: "requests",
    label: "Requests",
    iconName: "requests",
    hasDropdown: true,
    subItems: [
      { id: "req-credit", label: "Credit Request", iconName: "wallet" },
      { id: "req-msg", label: "Message Requests", iconName: "message" },
      { id: "req-del", label: "Delete Requests", iconName: "archive" },
    ],
  },
  {
    id: "logs",
    label: "Logs",
    iconName: "logs",
    hasDropdown: true,
    subItems: [
      { id: "log-admin", label: "Admin Activity", iconName: "shield" },
      { id: "log-client", label: "Client Activity", iconName: "users" },
      { id: "log-stats", label: "Statistics", iconName: "chart" },
    ],
  },
];

/* ------------------------------------------------------------------ client portal */

export interface ClientSidebarSubNavItem {
  id: string;
  label: string;
  iconName: SidebarSubIconName;
  targetView?: ClientDashboardView;
}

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
  subItems?: ClientSidebarSubNavItem[];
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
  shortId: string;
  senderId: string;
  type: "Shared" | "Dedicated";
  provider: string;
  status: "Active" | "Pending" | "Rejected";
  carrierSupport: string;
  badgeColor: string;
  createdAt: string;
  lastUpdated: string;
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
  category: "Promotional" | "Transactional" | "OTP";
  status: "Active" | "Pending" | "Inactive" | "Rejected";
  content: string;
  smsParts: number;
  updatedAt: string;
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
  {
    id: "client-users",
    label: "Users",
    iconName: "users",
    hasDropdown: true,
    subItems: [
      { id: "client-users-members", label: "Members", iconName: "users" },
      { id: "client-users-invites", label: "Invitations", iconName: "link" },
    ],
  },
  {
    id: "client-report",
    label: "SMS Report",
    iconName: "sms-report",
    hasDropdown: true,
    subItems: [
      { id: "client-rep-sent", label: "Reports", iconName: "send" },
      { id: "client-rep-camp", label: "Campaigns", iconName: "layers" },
      { id: "client-rep-sched", label: "Scheduled SMS", iconName: "calendar" },
    ],
  },
  {
    id: "client-developers",
    label: "Developers",
    iconName: "developers",
    hasDropdown: true,
    subItems: [
      { id: "client-dev-token", label: "API Token", iconName: "key" },
      { id: "client-dev-wh", label: "Webhooks", iconName: "webhook" },
      { id: "client-dev-rep", label: "API Report", iconName: "chart" },
    ],
  },
  {
    id: "client-billings",
    label: "Billings",
    iconName: "billings",
    hasDropdown: true,
    subItems: [
      { id: "client-bill-tx", label: "Transactions", iconName: "wallet" },
      { id: "client-bill-inv", label: "Invoices", iconName: "file" },
    ],
  },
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
    id: "sid-ns-demo",
    shortId: "014a..",
    senderId: "NS_DEMO",
    type: "Dedicated",
    provider: "Not assigned",
    status: "Pending",
    carrierSupport: "NTC & Ncell",
    badgeColor: "bg-indigo-500",
    createdAt: "Dec 14, 2026 - 11:42",
    lastUpdated: "Dec 14, 2026 - 11:42",
  },
  {
    id: "sid-the-demo",
    shortId: "a488..",
    senderId: "THE_DEMO",
    type: "Dedicated",
    provider: "Not assigned",
    status: "Pending",
    carrierSupport: "NTC Only",
    badgeColor: "bg-orange-400",
    createdAt: "Dec 14, 2026 - 10:05",
    lastUpdated: "Dec 14, 2026 - 10:05",
  },
  {
    id: "sid-ns-alert",
    shortId: "8172..",
    senderId: "NS_ALERT",
    type: "Shared",
    provider: "Not assigned",
    status: "Active",
    carrierSupport: "NTC & Ncell",
    badgeColor: "bg-emerald-500",
    createdAt: "Nov 4, 2026 - 13:41",
    lastUpdated: "Nov 16, 2026 - 13:58",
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
    id: "tpl-holi",
    name: "Holi Offer",
    category: "Promotional",
    status: "Active",
    content:
      "🌈 Happy Holi! Celebrate the festival of colours with amazing deals! Get UP TO 50% OFF on selected products!",
    smsParts: 4,
    updatedAt: "Dec 14, 2026",
  },
  {
    id: "tpl-black-friday",
    name: "Black Friday",
    category: "Promotional",
    status: "Pending",
    content: "Hello {firstname} Get up to 75% OFF on exclusive deals!",
    smsParts: 1,
    updatedAt: "Dec 7, 2026",
  },
  {
    id: "tpl-company",
    name: "company",
    category: "Promotional",
    status: "Pending",
    content:
      "Hello {{first_name}}, Greetings from {{company_name}}! We're writing to let you know about {{update_details}}.",
    smsParts: 6,
    updatedAt: "Nov 22, 2026",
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
