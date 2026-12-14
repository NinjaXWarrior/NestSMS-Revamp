"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  Bell,
  ChevronDown,
  Code2,
  Contact,
  FileBarChart2,
  FileCheck2,
  FileText,
  GitBranch,
  LayoutGrid,
  Link2,
  MessageSquare,
  MessageSquareText,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  ReceiptText,
  RefreshCw,
  ScrollText,
  Search,
  Send,
  Server,
  Settings,
  ShieldUser,
  Sun,
  Trophy,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { NEST_SMS_DESKTOP_LOGO_SRC, NEST_SMS_MOBILE_LOGO_SRC } from "@/constants/navbar";
import { cn } from "@/lib/utils";
import { BottomOverviewRow } from "./nest-sms-dashboard/BottomOverviewRow";
import { ClientDashboardView as ClientDashboardHome } from "./nest-sms-dashboard/ClientDashboardView";
import {
  ClientContactsView,
  ClientRoutesView,
  ClientSendSmsView,
  ClientTemplatesView,
} from "./nest-sms-dashboard/ClientSecondaryViews";
import {
  CLIENT_NOTIFICATIONS,
  CLIENT_SIDEBAR_NAV_ITEMS,
  CLIENT_WALLET_SUMMARY,
  INITIAL_NOTIFICATIONS,
  SIDEBAR_NAV_ITEMS,
  type ClientDashboardView,
  type ClientNotificationItem,
  type ClientScope,
  type ClientSidebarNavItem,
  type DashboardPortal,
  type DashboardView,
  type NotificationItem,
  type SidebarNavItem,
} from "./nest-sms-dashboard/data";
import { KpiCardsRow } from "./nest-sms-dashboard/KpiCardsRow";
import {
  DASHBOARD_STAGGER_VARIANTS,
  EASE_OUT,
  HighlightMatch,
} from "./nest-sms-dashboard/MotionPrimitives";
import { OperationsRow } from "./nest-sms-dashboard/OperationsRow";
import { RouteHealthPanel } from "./nest-sms-dashboard/RouteHealthPanel";
import {
  ClientsDirectoryView,
  LiveMessagesView,
  RoutesDetailView,
} from "./nest-sms-dashboard/SecondaryViews";
import { SmsTrafficPanel } from "./nest-sms-dashboard/SmsTrafficPanel";

export type {
  ClientDashboardView,
  DashboardPortal,
  DashboardView,
} from "./nest-sms-dashboard/data";

export interface NestSmsDashboardProps {
  portalMode?: DashboardPortal;
  defaultPortal?: DashboardPortal;
  onPortalModeChange?: (portal: DashboardPortal) => void;
  activeView?: DashboardView;
  onViewChange?: (view: DashboardView) => void;
  clientView?: ClientDashboardView;
  onClientViewChange?: (view: ClientDashboardView) => void;
  defaultDark?: boolean;
  className?: string;
}

const ADMIN_SIDEBAR_ICONS: Record<SidebarNavItem["iconName"], LucideIcon> = {
  dashboard: LayoutGrid,
  clients: Users,
  verification: FileCheck2,
  routes: GitBranch,
  tiers: Trophy,
  admins: ShieldUser,
  server: Server,
  billing: ReceiptText,
  "live-messages": Radio,
  requests: MessageSquare,
  logs: ScrollText,
};

const CLIENT_SIDEBAR_ICONS: Record<ClientSidebarNavItem["iconName"], LucideIcon> = {
  dashboard: LayoutGrid,
  "send-sms": Send,
  templates: FileText,
  routes: GitBranch,
  "url-shortener": Link2,
  contacts: Contact,
  users: Users,
  "sms-report": FileBarChart2,
  developers: Code2,
  billings: ReceiptText,
};

const ADMIN_QUICK_VIEWS: { id: DashboardView; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "live-messages", label: "Live Messages" },
  { id: "routes", label: "Routes" },
  { id: "clients", label: "Clients" },
];

const CLIENT_QUICK_VIEWS: { id: ClientDashboardView; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "send-sms", label: "Send SMS" },
  { id: "routes", label: "Sender IDs" },
  { id: "templates", label: "Templates" },
];

export default function NestSmsDashboard({
  portalMode: controlledPortal,
  defaultPortal = "admin",
  onPortalModeChange,
  activeView: controlledAdminView,
  onViewChange,
  clientView: controlledClientView,
  onClientViewChange,
  defaultDark = false,
  className,
}: NestSmsDashboardProps) {
  const [internalPortal, setInternalPortal] = useState<DashboardPortal>(defaultPortal);
  const currentPortal = controlledPortal ?? internalPortal;

  const [internalAdminView, setInternalAdminView] = useState<DashboardView>("dashboard");
  const currentAdminView = controlledAdminView ?? internalAdminView;

  const [internalClientView, setInternalClientView] = useState<ClientDashboardView>("dashboard");
  const currentClientView = controlledClientView ?? internalClientView;

  const [composerSeedMessage, setComposerSeedMessage] = useState<string | undefined>(undefined);
  const [isDark, setIsDark] = useState(defaultDark);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [clientScope, setClientScope] = useState<ClientScope>("direct");
  const [searchQuery, setSearchQuery] = useState("");
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState("Last updated 4m ago");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [adminNotifications, setAdminNotifications] =
    useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [clientNotifications, setClientNotifications] =
    useState<ClientNotificationItem[]>(CLIENT_NOTIFICATIONS);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  const searchInputId = useId();
  const scopeLabelId = useId();
  const bellButtonRef = useRef<HTMLButtonElement | null>(null);
  const notificationPanelRef = useRef<HTMLDivElement | null>(null);
  const toastCounterRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  const isClientPortal = currentPortal === "client";
  const activeNotifications = isClientPortal ? clientNotifications : adminNotifications;
  const unreadCount = activeNotifications.filter((item) => item.isUnread).length;

  const showToast = useCallback((message: string) => {
    toastCounterRef.current += 1;
    setToast({ id: toastCounterRef.current, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeoutId = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  useEffect(() => {
    if (!isNotificationOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !notificationPanelRef.current?.contains(target) &&
        !bellButtonRef.current?.contains(target)
      ) {
        setIsNotificationOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsNotificationOpen(false);
        bellButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isNotificationOpen]);

  const navigateAdminView = (nextView: DashboardView) => {
    setIsNotificationOpen(false);
    if (controlledAdminView === undefined) {
      setInternalAdminView(nextView);
    }
    onViewChange?.(nextView);
  };

  const navigateClientView = (nextView: ClientDashboardView) => {
    setIsNotificationOpen(false);
    if (controlledClientView === undefined) {
      setInternalClientView(nextView);
    }
    onClientViewChange?.(nextView);
  };

  const handlePortalSwitch = (nextPortal: DashboardPortal) => {
    setIsNotificationOpen(false);
    if (controlledPortal === undefined) {
      setInternalPortal(nextPortal);
    }
    onPortalModeChange?.(nextPortal);
  };

  const handleRefreshSnapshot = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdatedLabel("Updated just now");
      showToast("Telemetry snapshot refreshed");
    }, 650);
  };

  const handleToggleScope = () => {
    const nextScope: ClientScope = clientScope === "direct" ? "all" : "direct";
    setClientScope(nextScope);
    showToast(
      nextScope === "all"
        ? "Showing all clients including reseller sub-accounts"
        : "Showing direct clients only",
    );
  };

  const handleAdminSidebarClick = (item: SidebarNavItem) => {
    if (item.targetView) {
      navigateAdminView(item.targetView);
      return;
    }
    showToast(`${item.label} workspace is available in the live portal`);
  };

  const handleClientSidebarClick = (item: ClientSidebarNavItem) => {
    if (item.targetView) {
      navigateClientView(item.targetView);
      return;
    }
    showToast(`${item.label} section is available in the live client portal`);
  };

  const handleMarkAllRead = () => {
    if (isClientPortal) {
      setClientNotifications((items) => items.map((item) => ({ ...item, isUnread: false })));
    } else {
      setAdminNotifications((items) => items.map((item) => ({ ...item, isUnread: false })));
    }
  };

  const activeContentKey = isClientPortal
    ? `client-${currentClientView}`
    : `admin-${currentAdminView}`;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={cn(
          "relative flex w-full overflow-hidden rounded-2xl border text-left transition-colors duration-300",
          isDark
            ? "border-slate-800 bg-slate-950 text-slate-100"
            : "border-slate-200/90 bg-[#f6f8fb] text-slate-900",
          className,
        )}
      >
        {/* Sidebar */}
        <aside
          aria-label="Dashboard preview navigation"
          className={cn(
            "hidden shrink-0 flex-col border-r transition-[width,background-color,border-color] duration-250 lg:flex",
            isSidebarCollapsed ? "w-16" : "w-52",
            isDark ? "border-slate-800 bg-slate-900/95" : "border-slate-200/80 bg-white",
          )}
        >
          <div
            className={cn(
              "flex h-12 items-center border-b px-3",
              isSidebarCollapsed ? "justify-center" : "justify-between",
              isDark ? "border-slate-800" : "border-slate-200/80",
            )}
          >
            {isSidebarCollapsed ? (
              <Image
                src={NEST_SMS_MOBILE_LOGO_SRC}
                alt="Nest SMS"
                width={28}
                height={18}
                className="h-5 w-auto"
              />
            ) : (
              <Image
                src={NEST_SMS_DESKTOP_LOGO_SRC}
                alt="Nest SMS"
                width={116}
                height={20}
                className={cn("h-4.5 w-auto", isDark && "brightness-0 invert")}
              />
            )}
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed((prev) => !prev)}
              aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className={cn(
                "focus-visible:outline-primary rounded-md p-1 transition-colors focus-visible:outline-2",
                isDark
                  ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  : "text-slate-400 hover:bg-slate-100 hover:text-slate-700",
                isSidebarCollapsed && "hidden",
              )}
            >
              <PanelLeftClose className="size-4" aria-hidden="true" />
            </button>
          </div>

          {isSidebarCollapsed ? (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setIsSidebarCollapsed(false)}
                aria-label="Expand sidebar"
                className={cn(
                  "focus-visible:outline-primary rounded-md p-1.5 transition-colors focus-visible:outline-2",
                  isDark
                    ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-700",
                )}
              >
                <PanelLeftOpen className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <nav aria-label="Dashboard sections" className="flex-1 space-y-0.5 overflow-y-auto p-2">
            {isClientPortal
              ? CLIENT_SIDEBAR_NAV_ITEMS.map((item) => {
                  const IconComponent = CLIENT_SIDEBAR_ICONS[item.iconName];
                  const isActive = item.targetView === currentClientView;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleClientSidebarClick(item)}
                      aria-current={isActive ? "page" : undefined}
                      title={isSidebarCollapsed ? item.label : undefined}
                      className={cn(
                        "focus-visible:outline-primary relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition-colors focus-visible:outline-2",
                        isSidebarCollapsed && "justify-center px-1.5",
                        isActive
                          ? isDark
                            ? "text-[#4a94ec]"
                            : "text-primary"
                          : isDark
                            ? "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                            : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nest-sidebar-active"
                          aria-hidden="true"
                          transition={{ type: "spring", bounce: 0, duration: 0.38 }}
                          className={cn(
                            "absolute inset-0 rounded-lg",
                            isDark ? "bg-[#4a94ec]/15" : "bg-primary/10",
                          )}
                        />
                      ) : null}
                      <IconComponent className="relative z-10 size-4 shrink-0" aria-hidden="true" />
                      {!isSidebarCollapsed ? (
                        <>
                          <span className="relative z-10 truncate">{item.label}</span>
                          {item.hasDropdown ? (
                            <ChevronDown
                              className="relative z-10 ml-auto size-3.5 shrink-0 opacity-60"
                              aria-hidden="true"
                            />
                          ) : null}
                        </>
                      ) : null}
                    </button>
                  );
                })
              : SIDEBAR_NAV_ITEMS.map((item) => {
                  const IconComponent = ADMIN_SIDEBAR_ICONS[item.iconName];
                  const isActive =
                    (item.id === "dashboard" && currentAdminView === "dashboard") ||
                    (item.id === "live-messages" && currentAdminView === "live-messages") ||
                    (item.id === "routes" && currentAdminView === "routes") ||
                    (item.id === "clients" && currentAdminView === "clients");

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAdminSidebarClick(item)}
                      aria-current={isActive ? "page" : undefined}
                      title={isSidebarCollapsed ? item.label : undefined}
                      className={cn(
                        "focus-visible:outline-primary relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition-colors focus-visible:outline-2",
                        isSidebarCollapsed && "justify-center px-1.5",
                        isActive
                          ? isDark
                            ? "text-[#4a94ec]"
                            : "text-primary"
                          : isDark
                            ? "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                            : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nest-sidebar-active"
                          aria-hidden="true"
                          transition={{ type: "spring", bounce: 0, duration: 0.38 }}
                          className={cn(
                            "absolute inset-0 rounded-lg",
                            isDark ? "bg-[#4a94ec]/15" : "bg-primary/10",
                          )}
                        />
                      ) : null}
                      <IconComponent className="relative z-10 size-4 shrink-0" aria-hidden="true" />
                      {!isSidebarCollapsed ? (
                        <>
                          <span className="relative z-10 truncate">{item.label}</span>
                          {item.hasDropdown ? (
                            <ChevronDown
                              className="relative z-10 ml-auto size-3.5 shrink-0 opacity-60"
                              aria-hidden="true"
                            />
                          ) : null}
                        </>
                      ) : null}
                    </button>
                  );
                })}
          </nav>

          {/* Client Sidebar Pinned Wallet Strip */}
          {isClientPortal ? (
            <div className="p-2 pt-0">
              {isSidebarCollapsed ? (
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Balance: ${CLIENT_WALLET_SUMMARY.compactBalance} · Credits: ${CLIENT_WALLET_SUMMARY.compactCredits}`,
                    )
                  }
                  aria-label="Wallet balance and credits"
                  className={cn(
                    "flex w-full flex-col items-center justify-center gap-0.5 rounded-xl border py-2 transition-colors",
                    isDark
                      ? "border-slate-800 bg-slate-950 text-slate-200 hover:border-[#4a94ec]/50"
                      : "hover:border-primary/40 border-slate-200 bg-slate-50 text-slate-800",
                  )}
                >
                  <Wallet
                    className={cn("size-4", isDark ? "text-[#4a94ec]" : "text-primary")}
                    aria-hidden="true"
                  />
                  <span className="text-[9px] font-bold tabular-nums">708K</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => showToast("Manage wallet top-ups & billing history in Billings")}
                  className={cn(
                    "w-full rounded-xl border p-2.5 text-left transition-colors",
                    isDark
                      ? "border-slate-800 bg-slate-950/90 hover:border-[#4a94ec]/50"
                      : "hover:border-primary/40 border-slate-200 bg-white shadow-2xs",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-lg",
                        isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
                      )}
                    >
                      <Wallet className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-[9px] font-semibold tracking-wider uppercase",
                          isDark ? "text-slate-400" : "text-slate-500",
                        )}
                      >
                        Balance
                      </p>
                      <p className="truncate text-xs font-bold tabular-nums">
                        {CLIENT_WALLET_SUMMARY.compactBalance}
                      </p>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "my-2 border-t",
                      isDark ? "border-slate-800" : "border-slate-100",
                    )}
                  />
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-lg",
                        isDark
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-emerald-50 text-emerald-600",
                      )}
                    >
                      <MessageSquareText className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-[9px] font-semibold tracking-wider uppercase",
                          isDark ? "text-slate-400" : "text-slate-500",
                        )}
                      >
                        SMS Credits
                      </p>
                      <p className="truncate text-xs font-bold tabular-nums">
                        {CLIENT_WALLET_SUMMARY.compactCredits}
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </div>
          ) : null}
        </aside>

        {/* Main Panel */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header */}
          <div
            className={cn(
              "relative z-20 flex h-12 items-center justify-between gap-2 border-b px-3 sm:px-4",
              isDark ? "border-slate-800 bg-slate-900/90" : "border-slate-200/80 bg-white",
            )}
          >
            <div className="flex min-w-0 shrink-0 items-center gap-2">
              <Image
                src={NEST_SMS_MOBILE_LOGO_SRC}
                alt="Nest SMS"
                width={26}
                height={16}
                className="h-4.5 w-auto lg:hidden"
              />
              <span className="truncate text-[13px] font-semibold tracking-tight sm:text-sm">
                Nest SMS
              </span>
              {isClientPortal ? (
                <span
                  className={cn(
                    "hidden items-center gap-1.5 text-[13px] sm:inline-flex",
                    isDark ? "text-slate-400" : "text-slate-500",
                  )}
                >
                  <span aria-hidden="true">/</span>
                  <span className={cn("font-medium", isDark ? "text-slate-200" : "text-slate-700")}>
                    Admin Prasad
                  </span>
                </span>
              ) : null}
            </div>

            <div className="relative hidden max-w-sm flex-1 sm:block">
              <label htmlFor={searchInputId} className="sr-only">
                {isClientPortal
                  ? "Search sender IDs, templates, or contacts"
                  : "Search routes, messages, or clients"}
              </label>
              <Search
                className={cn(
                  "pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2",
                  isDark ? "text-slate-500" : "text-slate-400",
                )}
                aria-hidden="true"
              />
              <input
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchQuery("");
                }}
                placeholder="Search or jump to..."
                className={cn(
                  "focus-visible:border-primary h-8 w-full rounded-lg border pr-14 pl-8 text-xs transition-colors outline-none",
                  isDark
                    ? "border-slate-800 bg-slate-950 text-slate-100 placeholder:text-slate-500"
                    : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border px-1.5 py-0.5 text-[9.5px] font-medium",
                  isDark
                    ? "border-slate-700 bg-slate-900 text-slate-400"
                    : "border-slate-200 bg-white text-slate-500",
                )}
              >
                Ctrl + K
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {isClientPortal ? (
                <button
                  type="button"
                  onClick={() => navigateClientView("send-sms")}
                  aria-label="Send SMS"
                  title="Send SMS"
                  className={cn(
                    "focus-visible:outline-primary grid size-7.5 place-items-center rounded-lg transition-colors focus-visible:outline-2",
                    isDark
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  <Send className="size-3.5" aria-hidden="true" />
                </button>
              ) : (
                <>
                  <span
                    className={cn(
                      "hidden text-[11px] xl:inline",
                      isDark ? "text-slate-400" : "text-slate-500",
                    )}
                  >
                    {lastUpdatedLabel}
                  </span>

                  <button
                    type="button"
                    onClick={handleRefreshSnapshot}
                    aria-label="Refresh dashboard data"
                    className={cn(
                      "focus-visible:outline-primary grid size-7.5 place-items-center rounded-lg transition-colors focus-visible:outline-2",
                      isDark
                        ? "text-slate-300 hover:bg-slate-800"
                        : "text-slate-600 hover:bg-slate-100",
                    )}
                  >
                    <RefreshCw
                      className={cn("size-3.5", isRefreshing && "text-primary animate-spin")}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="hidden items-center gap-1.5 md:flex">
                    <span
                      id={scopeLabelId}
                      className={cn(
                        "text-[11px] font-medium",
                        isDark ? "text-slate-300" : "text-slate-700",
                      )}
                    >
                      All clients
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={clientScope === "all"}
                      aria-labelledby={scopeLabelId}
                      onClick={handleToggleScope}
                      className={cn(
                        "focus-visible:outline-primary relative h-5 w-9 rounded-full transition-colors focus-visible:outline-2",
                        clientScope === "all"
                          ? "bg-primary"
                          : isDark
                            ? "bg-slate-700"
                            : "bg-slate-300",
                      )}
                    >
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ x: clientScope === "all" ? 16 : 2 }}
                        transition={{ type: "spring", stiffness: 500, damping: 32 }}
                        className="absolute top-0.5 left-0 size-4 rounded-full bg-white shadow-xs"
                      />
                    </button>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? "Switch preview to light mode" : "Switch preview to dark mode"}
                className={cn(
                  "focus-visible:outline-primary grid size-7.5 place-items-center overflow-hidden rounded-lg transition-colors focus-visible:outline-2",
                  isDark
                    ? "text-amber-300 hover:bg-slate-800"
                    : "text-slate-600 hover:bg-slate-100",
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? "dark" : "light"}
                    initial={shouldReduceMotion ? false : { y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { y: -6, opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    {isDark ? (
                      <Moon className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Sun className="size-3.5" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <div className="relative">
                <button
                  ref={bellButtonRef}
                  type="button"
                  onClick={() => setIsNotificationOpen((prev) => !prev)}
                  aria-expanded={isNotificationOpen}
                  aria-label={
                    unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"
                  }
                  className={cn(
                    "focus-visible:outline-primary relative grid size-7.5 place-items-center rounded-lg transition-colors focus-visible:outline-2",
                    isDark
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  <Bell className="size-3.5" aria-hidden="true" />
                  {unreadCount > 0 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose-500"
                    />
                  ) : null}
                </button>

                <AnimatePresence>
                  {isNotificationOpen ? (
                    <motion.div
                      ref={notificationPanelRef}
                      role="dialog"
                      aria-label="Recent notifications"
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className={cn(
                        "absolute top-10 right-0 z-40 w-72 rounded-xl border p-3 shadow-xl",
                        isDark
                          ? "border-slate-800 bg-slate-900 text-slate-100"
                          : "border-slate-200 bg-white text-slate-900",
                      )}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <p className="text-xs font-semibold">Notifications</p>
                        <button
                          type="button"
                          onClick={handleMarkAllRead}
                          className={cn(
                            "text-[11px] font-medium hover:underline",
                            isDark ? "text-[#4a94ec]" : "text-primary",
                          )}
                        >
                          Mark all read
                        </button>
                      </div>
                      <ul className="space-y-1.5">
                        {isClientPortal
                          ? clientNotifications.map((item) => (
                              <li key={item.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setClientNotifications((items) =>
                                      items.map((entry) =>
                                        entry.id === item.id
                                          ? { ...entry, isUnread: false }
                                          : entry,
                                      ),
                                    );
                                    navigateClientView(item.targetView);
                                  }}
                                  className={cn(
                                    "w-full rounded-lg p-2 text-left text-[11px] transition-colors",
                                    item.isUnread
                                      ? isDark
                                        ? "bg-[#4a94ec]/10 hover:bg-[#4a94ec]/15"
                                        : "bg-primary/5 hover:bg-primary/10"
                                      : isDark
                                        ? "hover:bg-slate-800"
                                        : "hover:bg-slate-50",
                                  )}
                                >
                                  <span className="font-semibold">{item.actor}</span>{" "}
                                  <span className={isDark ? "text-slate-300" : "text-slate-600"}>
                                    {item.action}
                                  </span>{" "}
                                  <span className="font-semibold">
                                    <HighlightMatch
                                      text={item.subject}
                                      query={searchQuery}
                                      isDark={isDark}
                                    />
                                  </span>
                                  <span
                                    className={cn(
                                      "mt-0.5 block text-[10px]",
                                      isDark ? "text-slate-500" : "text-slate-400",
                                    )}
                                  >
                                    {item.timeAgo} ago
                                  </span>
                                </button>
                              </li>
                            ))
                          : adminNotifications.map((item) => (
                              <li key={item.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setAdminNotifications((items) =>
                                      items.map((entry) =>
                                        entry.id === item.id
                                          ? { ...entry, isUnread: false }
                                          : entry,
                                      ),
                                    );
                                    navigateAdminView(item.targetView);
                                  }}
                                  className={cn(
                                    "w-full rounded-lg p-2 text-left text-[11px] transition-colors",
                                    item.isUnread
                                      ? isDark
                                        ? "bg-[#4a94ec]/10 hover:bg-[#4a94ec]/15"
                                        : "bg-primary/5 hover:bg-primary/10"
                                      : isDark
                                        ? "hover:bg-slate-800"
                                        : "hover:bg-slate-50",
                                  )}
                                >
                                  <span className="font-semibold">{item.actor}</span>{" "}
                                  <span className={isDark ? "text-slate-300" : "text-slate-600"}>
                                    {item.action}
                                  </span>{" "}
                                  <span className="font-semibold">
                                    <HighlightMatch
                                      text={item.subject}
                                      query={searchQuery}
                                      isDark={isDark}
                                    />
                                  </span>
                                  <span
                                    className={cn(
                                      "mt-0.5 block text-[10px]",
                                      isDark ? "text-slate-500" : "text-slate-400",
                                    )}
                                  >
                                    {item.timeAgo} ago
                                  </span>
                                </button>
                              </li>
                            ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() =>
                  showToast("Workspace preferences are synced with your Nest SMS account")
                }
                aria-label="Workspace settings"
                className={cn(
                  "focus-visible:outline-primary hidden size-7.5 place-items-center rounded-lg transition-colors focus-visible:outline-2 sm:grid",
                  isDark
                    ? "text-slate-300 hover:bg-slate-800"
                    : "text-slate-600 hover:bg-slate-100",
                )}
              >
                <Settings className="size-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handlePortalSwitch(isClientPortal ? "admin" : "client")}
                title={
                  isClientPortal
                    ? "Switch to Admin Portal preview"
                    : "Switch to Client Portal preview"
                }
                aria-label={
                  isClientPortal
                    ? "Client profile Admin Prasad, click to switch to Admin preview"
                    : "Admin profile, click to switch to Client preview"
                }
                className={cn(
                  "inline-flex size-7 items-center justify-center rounded-full text-xs font-semibold transition-transform hover:scale-105",
                  isClientPortal
                    ? "bg-primary-gradient text-white"
                    : isDark
                      ? "bg-[#4a94ec]/20 text-[#4a94ec]"
                      : "bg-primary/10 text-primary",
                )}
              >
                {isClientPortal ? "A" : "N"}
              </button>
            </div>
          </div>

          {/* Mobile Quick View Bar */}
          <div
            className={cn(
              "flex items-center gap-1.5 overflow-x-auto border-b px-3 py-1.5 lg:hidden",
              isDark ? "border-slate-800 bg-slate-900/60" : "border-slate-200/80 bg-white/80",
            )}
          >
            {isClientPortal
              ? CLIENT_QUICK_VIEWS.map((viewItem) => {
                  const isSelected = currentClientView === viewItem.id;
                  return (
                    <button
                      key={viewItem.id}
                      type="button"
                      onClick={() => navigateClientView(viewItem.id)}
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                        isSelected
                          ? "bg-primary-gradient text-white"
                          : isDark
                            ? "bg-slate-800 text-slate-300"
                            : "bg-slate-100 text-slate-600",
                      )}
                    >
                      {viewItem.label}
                    </button>
                  );
                })
              : ADMIN_QUICK_VIEWS.map((viewItem) => {
                  const isSelected = currentAdminView === viewItem.id;
                  return (
                    <button
                      key={viewItem.id}
                      type="button"
                      onClick={() => navigateAdminView(viewItem.id)}
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                        isSelected
                          ? "bg-primary-gradient text-white"
                          : isDark
                            ? "bg-slate-800 text-slate-300"
                            : "bg-slate-100 text-slate-600",
                      )}
                    >
                      {viewItem.label}
                    </button>
                  );
                })}
          </div>

          {/* Body Content */}
          <div className="flex-1 p-2.5 sm:p-3.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeContentKey}
                variants={DASHBOARD_STAGGER_VARIANTS}
                initial="hidden"
                animate="show"
                exit="exit"
                className="space-y-2.5"
              >
                {isClientPortal ? (
                  currentClientView === "dashboard" ? (
                    <ClientDashboardHome
                      searchQuery={searchQuery}
                      isDark={isDark}
                      onNavigate={navigateClientView}
                      onShowToast={showToast}
                    />
                  ) : currentClientView === "send-sms" ? (
                    <ClientSendSmsView
                      initialMessage={composerSeedMessage}
                      isDark={isDark}
                      onShowToast={showToast}
                    />
                  ) : currentClientView === "templates" ? (
                    <ClientTemplatesView
                      searchQuery={searchQuery}
                      isDark={isDark}
                      onUseTemplate={(content) => {
                        setComposerSeedMessage(content);
                        navigateClientView("send-sms");
                        showToast("Template loaded into SMS composer");
                      }}
                    />
                  ) : currentClientView === "routes" ? (
                    <ClientRoutesView
                      searchQuery={searchQuery}
                      isDark={isDark}
                      onShowToast={showToast}
                    />
                  ) : (
                    <ClientContactsView
                      searchQuery={searchQuery}
                      isDark={isDark}
                      onNavigate={navigateClientView}
                    />
                  )
                ) : currentAdminView === "dashboard" ? (
                  <>
                    <KpiCardsRow
                      scope={clientScope}
                      isDark={isDark}
                      onNavigate={navigateAdminView}
                      onShowToast={showToast}
                    />
                    <OperationsRow
                      scope={clientScope}
                      isDark={isDark}
                      onNavigate={navigateAdminView}
                    />
                    <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
                      <SmsTrafficPanel scope={clientScope} isDark={isDark} />
                      <RouteHealthPanel
                        searchQuery={searchQuery}
                        isDark={isDark}
                        onNavigate={navigateAdminView}
                      />
                    </div>
                    <BottomOverviewRow
                      scope={clientScope}
                      isDark={isDark}
                      onNavigate={navigateAdminView}
                    />
                  </>
                ) : currentAdminView === "live-messages" ? (
                  <LiveMessagesView searchQuery={searchQuery} isDark={isDark} />
                ) : currentAdminView === "routes" ? (
                  <RoutesDetailView searchQuery={searchQuery} isDark={isDark} />
                ) : (
                  <ClientsDirectoryView
                    scope={clientScope}
                    searchQuery={searchQuery}
                    isDark={isDark}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <p className={cn("mt-2.5 text-[10px]", isDark ? "text-slate-500" : "text-slate-400")}>
              {isClientPortal
                ? "Nepal time · live wallet & delivery sync · rates exclude VAT"
                : "Nepal time · updates every 15 minutes · revenue excludes VAT"}
            </p>
          </div>
        </div>

        {/* Scoped Toast */}
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center px-4"
        >
          <AnimatePresence>
            {toast ? (
              <motion.p
                key={toast.id}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium shadow-lg",
                  isDark ? "bg-primary-gradient text-white" : "bg-slate-900 text-white",
                )}
              >
                {toast.message}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
