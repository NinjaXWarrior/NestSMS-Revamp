"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  Archive,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  Code2,
  Contact,
  FileBarChart2,
  FileCheck2,
  FileText,
  GitBranch,
  KeyRound,
  Layers,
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
  Settings,
  Share2,
  ShieldUser,
  Sun,
  Trophy,
  Users,
  Wallet,
  Webhook,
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
  RESELLER_DISCLOSURE,
  SIDEBAR_NAV_ITEMS,
  type ClientDashboardView,
  type ClientNotificationItem,
  type ClientSidebarNavItem,
  type ClientSidebarSubNavItem,
  type DashboardPortal,
  type DashboardView,
  type NotificationItem,
  type ResellerClientsTab,
  type ResellerRoutesTab,
  type SidebarNavItem,
  type SidebarSubIconName,
  type SidebarSubNavItem,
} from "./nest-sms-dashboard/data";
import { DisclosurePanel } from "./nest-sms-dashboard/DisclosurePanel";
import { KpiCardsRow } from "./nest-sms-dashboard/KpiCardsRow";
import {
  DASHBOARD_STAGGER_VARIANTS,
  EASE_OUT,
  HighlightMatch,
} from "./nest-sms-dashboard/MotionPrimitives";
import { OperationsRow } from "./nest-sms-dashboard/OperationsRow";
import {
  ClientsDirectoryView,
  LiveMessagesView,
  RoutesDetailView,
} from "./nest-sms-dashboard/SecondaryViews";
import { SmsTrafficPanel } from "./nest-sms-dashboard/SmsTrafficPanel";
import { TreeConnector } from "./nest-sms-dashboard/TreeConnector";

export type {
  ClientDashboardView,
  DashboardPortal,
  DashboardView,
  ResellerClientsTab,
  ResellerRoutesTab,
} from "./nest-sms-dashboard/data";

export interface NestSmsDashboardProps {
  portalMode?: DashboardPortal;
  defaultPortal?: DashboardPortal;
  onPortalModeChange?: (portal: DashboardPortal) => void;
  activeView?: DashboardView;
  onViewChange?: (view: DashboardView) => void;
  routesTab?: ResellerRoutesTab;
  onRoutesTabChange?: (tab: ResellerRoutesTab) => void;
  clientsTab?: ResellerClientsTab;
  onClientsTabChange?: (tab: ResellerClientsTab) => void;
  clientView?: ClientDashboardView;
  onClientViewChange?: (view: ClientDashboardView) => void;
  defaultDark?: boolean;
  className?: string;
}

const SIDEBAR_SUB_ICONS: Record<SidebarSubIconName, LucideIcon> = {
  shared: Share2,
  dedicated: ShieldUser,
  file: FileText,
  key: KeyRound,
  book: BookOpen,
  webhook: Webhook,
  wallet: Wallet,
  send: Send,
  layers: Layers,
  calendar: Calendar,
  users: Users,
  link: Link2,
  chart: BarChart3,
  shield: ShieldUser,
  message: MessageSquare,
  archive: Archive,
};

const RESELLER_SIDEBAR_ICONS: Record<SidebarNavItem["iconName"], LucideIcon> = {
  dashboard: LayoutGrid,
  clients: Users,
  admins: ShieldUser,
  verification: FileCheck2,
  routes: GitBranch,
  tiers: Trophy,
  developers: Code2,
  billing: ReceiptText,
  "sms-report": FileBarChart2,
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

const RESELLER_QUICK_VIEWS: { id: DashboardView; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "live-messages", label: "Live Messages" },
  { id: "routes", label: "Routes" },
  { id: "clients", label: "Direct Clients" },
];

const CLIENT_QUICK_VIEWS: { id: ClientDashboardView; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "send-sms", label: "Send SMS" },
  { id: "routes", label: "Sender IDs" },
  { id: "templates", label: "Templates" },
];

export default function NestSmsDashboard({
  portalMode: controlledPortal,
  defaultPortal = "reseller",
  onPortalModeChange,
  activeView: controlledResellerView,
  onViewChange,
  routesTab: controlledRoutesTab,
  onRoutesTabChange,
  clientsTab: controlledClientsTab,
  onClientsTabChange,
  clientView: controlledClientView,
  onClientViewChange,
  defaultDark = false,
  className,
}: NestSmsDashboardProps) {
  const [internalPortal, setInternalPortal] = useState<DashboardPortal>(defaultPortal);
  const currentPortal = controlledPortal ?? internalPortal;

  const [internalResellerView, setInternalResellerView] = useState<DashboardView>("dashboard");
  const currentResellerView = controlledResellerView ?? internalResellerView;

  const [internalRoutesTab, setInternalRoutesTab] = useState<ResellerRoutesTab>("shared");
  const currentRoutesTab = controlledRoutesTab ?? internalRoutesTab;

  const [internalClientsTab, setInternalClientsTab] = useState<ResellerClientsTab>("business");
  const currentClientsTab = controlledClientsTab ?? internalClientsTab;

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const [internalClientView, setInternalClientView] = useState<ClientDashboardView>("dashboard");
  const currentClientView = controlledClientView ?? internalClientView;

  const [composerSeedMessage, setComposerSeedMessage] = useState<string | undefined>(undefined);
  const [isDark, setIsDark] = useState(defaultDark);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState("Last updated 4m ago");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [resellerNotifications, setResellerNotifications] =
    useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [clientNotifications, setClientNotifications] =
    useState<ClientNotificationItem[]>(CLIENT_NOTIFICATIONS);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  // The page owns the scroll until the user clicks into the dashboard.
  const [isScrollEngaged, setIsScrollEngaged] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const searchInputId = useId();
  const bellButtonRef = useRef<HTMLButtonElement | null>(null);
  const notificationPanelRef = useRef<HTMLDivElement | null>(null);
  const toastCounterRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  const isClientPortal = currentPortal === "client";
  const activeNotifications = isClientPortal ? clientNotifications : resellerNotifications;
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
    if (!isScrollEngaged) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsScrollEngaged(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsScrollEngaged(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isScrollEngaged]);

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

  const navigateResellerView = (nextView: DashboardView) => {
    setIsNotificationOpen(false);
    if (controlledResellerView === undefined) {
      setInternalResellerView(nextView);
    }
    if (nextView === "clients" || nextView === "routes") {
      setExpandedGroups((prev) => ({ ...prev, [nextView]: true }));
    }
    onViewChange?.(nextView);
  };

  const navigateRoutesTab = (nextTab: ResellerRoutesTab) => {
    if (controlledRoutesTab === undefined) {
      setInternalRoutesTab(nextTab);
    }
    onRoutesTabChange?.(nextTab);
  };

  const navigateClientsTab = (nextTab: ResellerClientsTab) => {
    if (controlledClientsTab === undefined) {
      setInternalClientsTab(nextTab);
    }
    onClientsTabChange?.(nextTab);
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
      showToast("Reseller snapshot refreshed");
    }, 650);
  };

  const handleResellerSidebarClick = (item: SidebarNavItem) => {
    if (item.subItems) {
      const isCurrentlyExpanded =
        expandedGroups[item.id] ??
        Boolean(item.targetView && currentResellerView === item.targetView);
      if (!item.targetView || currentResellerView === item.targetView) {
        setExpandedGroups((prev) => ({ ...prev, [item.id]: !isCurrentlyExpanded }));
      } else {
        setExpandedGroups((prev) => ({ ...prev, [item.id]: true }));
        navigateResellerView(item.targetView);
      }
      return;
    }
    if (item.targetView) {
      navigateResellerView(item.targetView);
      return;
    }
    showToast(`${item.label} workspace is available in the live reseller portal`);
  };

  const handleResellerSubItemClick = (subItem: SidebarSubNavItem) => {
    if (subItem.targetView) {
      setExpandedGroups((prev) => ({ ...prev, [subItem.targetView!]: true }));
      if (subItem.targetView === "routes" && subItem.subTab) {
        navigateRoutesTab(subItem.subTab as ResellerRoutesTab);
      } else if (subItem.targetView === "clients" && subItem.subTab) {
        navigateClientsTab(subItem.subTab as ResellerClientsTab);
      }
      navigateResellerView(subItem.targetView);
      return;
    }
    showToast(`${subItem.label} is available in the live reseller portal`);
  };

  const handleClientSidebarClick = (item: ClientSidebarNavItem) => {
    if (item.subItems) {
      const isCurrentlyExpanded = expandedGroups[item.id] ?? false;
      setExpandedGroups((prev) => ({ ...prev, [item.id]: !isCurrentlyExpanded }));
      return;
    }
    if (item.targetView) {
      navigateClientView(item.targetView);
      return;
    }
    showToast(`${item.label} section is available in the live client portal`);
  };

  const handleClientSubItemClick = (subItem: ClientSidebarSubNavItem) => {
    if (subItem.targetView) {
      navigateClientView(subItem.targetView);
      return;
    }
    showToast(`${subItem.label} is available in the live client portal`);
  };

  const handleMarkAllRead = () => {
    if (isClientPortal) {
      setClientNotifications((items) => items.map((item) => ({ ...item, isUnread: false })));
    } else {
      setResellerNotifications((items) => items.map((item) => ({ ...item, isUnread: false })));
    }
  };

  const activeContentKey = isClientPortal
    ? `client-${currentClientView}`
    : `reseller-${currentResellerView}`;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        // onClick, not pointerdown: a touch swipe over the dashboard must still scroll the page.
        onClick={() => setIsScrollEngaged(true)}
        data-lenis-prevent={isScrollEngaged || undefined}
        className={cn(
          "relative flex h-full min-h-0 w-full overflow-hidden rounded-2xl border text-left transition-colors duration-300",
          isDark
            ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#efefef]"
            : "border-slate-200/90 bg-[#f6f8fb] text-slate-900",
          className,
        )}
      >
        {/* Sidebar */}
        <aside
          aria-label="Dashboard preview navigation"
          className={cn(
            "hidden h-full min-h-0 shrink-0 flex-col border-r transition-[width,background-color,border-color] duration-250 @[1024px]:flex",
            isSidebarCollapsed ? "w-16" : "w-52",
            isDark ? "border-[#3c3c3c] bg-[#181818]" : "border-slate-200/80 bg-white",
          )}
        >
          <div
            className={cn(
              "flex h-12 items-center border-b px-3",
              isSidebarCollapsed ? "justify-center" : "justify-between",
              isDark ? "border-[#3c3c3c]" : "border-slate-200/80",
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
                  ? "text-[#a1a1aa] hover:bg-[#2d2d30] hover:text-[#efefef]"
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
                    ? "text-[#a1a1aa] hover:bg-[#2d2d30] hover:text-[#efefef]"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-700",
                )}
              >
                <PanelLeftOpen className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <nav
            aria-label="Dashboard sections"
            data-lenis-prevent={isScrollEngaged || undefined}
            className={cn(
              "min-h-0 flex-1 space-y-0.5 overscroll-contain p-2",
              isScrollEngaged ? "overflow-y-auto" : "overflow-y-hidden",
            )}
          >
            {isClientPortal
              ? CLIENT_SIDEBAR_NAV_ITEMS.map((item) => {
                  const IconComponent = CLIENT_SIDEBAR_ICONS[item.iconName];
                  const isActive = item.targetView === currentClientView;
                  const isGroupExpanded = Boolean(item.subItems && expandedGroups[item.id]);

                  return (
                    <div key={item.id} className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => handleClientSidebarClick(item)}
                        aria-current={isActive ? "page" : undefined}
                        aria-expanded={item.subItems ? isGroupExpanded : undefined}
                        title={isSidebarCollapsed ? item.label : undefined}
                        className={cn(
                          "focus-visible:outline-primary relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition-colors focus-visible:outline-2",
                          isSidebarCollapsed && "justify-center px-1.5",
                          isActive
                            ? isDark
                              ? "text-[#4a94ec]"
                              : "text-primary"
                            : isDark
                              ? "text-[#cccccc] hover:bg-[#2d2d30] hover:text-[#efefef]"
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
                        <IconComponent
                          className="relative z-10 size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {!isSidebarCollapsed ? (
                          <>
                            <span className="relative z-10 truncate">{item.label}</span>
                            {item.hasDropdown ? (
                              <ChevronDown
                                className={cn(
                                  "relative z-10 ml-auto size-3.5 shrink-0 opacity-60 transition-transform duration-200",
                                  isGroupExpanded && "rotate-180",
                                )}
                                aria-hidden="true"
                              />
                            ) : null}
                          </>
                        ) : null}
                      </button>

                      {!isSidebarCollapsed && item.subItems ? (
                        <div
                          aria-hidden={!isGroupExpanded}
                          className={cn(
                            "ml-4 grid transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                            isGroupExpanded
                              ? "mt-0.5 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div
                            className={cn(
                              "min-h-0 overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                              isGroupExpanded ? "translate-y-0" : "-translate-y-1.5",
                            )}
                          >
                            {item.subItems.map((subItem, idx) => {
                              const SubIcon = SIDEBAR_SUB_ICONS[subItem.iconName];
                              const isLast = idx === item.subItems!.length - 1;
                              const isSubActive = Boolean(
                                subItem.targetView && currentClientView === subItem.targetView,
                              );

                              return (
                                <div key={subItem.id} className="relative flex items-center">
                                  <TreeConnector
                                    isLast={isLast}
                                    borderClassName={
                                      isDark ? "border-[#3c3c3c]" : "border-slate-200"
                                    }
                                  />
                                  <button
                                    type="button"
                                    tabIndex={isGroupExpanded ? 0 : -1}
                                    onClick={() => handleClientSubItemClick(subItem)}
                                    aria-current={isSubActive ? "page" : undefined}
                                    className={cn(
                                      "focus-visible:outline-primary relative ml-3.5 flex flex-1 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11.5px] font-medium transition-colors focus-visible:outline-2",
                                      isSubActive
                                        ? isDark
                                          ? "text-[#4a94ec]"
                                          : "text-primary"
                                        : isDark
                                          ? "text-[#cccccc] hover:bg-[#2d2d30] hover:text-[#efefef]"
                                          : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
                                    )}
                                  >
                                    <SubIcon
                                      className="relative z-10 size-3.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span className="relative z-10 truncate">{subItem.label}</span>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })
              : SIDEBAR_NAV_ITEMS.map((item) => {
                  const IconComponent = RESELLER_SIDEBAR_ICONS[item.iconName];
                  const isActive =
                    (item.id === "dashboard" && currentResellerView === "dashboard") ||
                    (item.id === "live-messages" && currentResellerView === "live-messages") ||
                    (item.id === "routes" && currentResellerView === "routes") ||
                    (item.id === "clients" && currentResellerView === "clients");
                  const isGroupExpanded = Boolean(
                    item.subItems &&
                    (expandedGroups[item.id] ??
                      Boolean(item.targetView && currentResellerView === item.targetView)),
                  );

                  return (
                    <div key={item.id} className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => handleResellerSidebarClick(item)}
                        aria-current={isActive && !item.subItems ? "page" : undefined}
                        aria-expanded={item.subItems ? isGroupExpanded : undefined}
                        title={isSidebarCollapsed ? item.label : undefined}
                        className={cn(
                          "focus-visible:outline-primary relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition-colors focus-visible:outline-2",
                          isSidebarCollapsed && "justify-center px-1.5",
                          isActive
                            ? isDark
                              ? "text-[#4a94ec]"
                              : "text-primary"
                            : isDark
                              ? "text-[#cccccc] hover:bg-[#2d2d30] hover:text-[#efefef]"
                              : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
                        )}
                      >
                        {isActive && !item.subItems ? (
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
                        <IconComponent
                          className="relative z-10 size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {!isSidebarCollapsed ? (
                          <>
                            <span className="relative z-10 truncate">{item.label}</span>
                            {item.hasDropdown ? (
                              <ChevronDown
                                className={cn(
                                  "relative z-10 ml-auto size-3.5 shrink-0 opacity-60 transition-transform duration-200",
                                  isGroupExpanded && "rotate-180",
                                )}
                                aria-hidden="true"
                              />
                            ) : null}
                          </>
                        ) : null}
                      </button>

                      {!isSidebarCollapsed && item.subItems ? (
                        <div
                          aria-hidden={!isGroupExpanded}
                          className={cn(
                            "ml-4 grid transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                            isGroupExpanded
                              ? "mt-0.5 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div
                            className={cn(
                              "min-h-0 overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                              isGroupExpanded ? "translate-y-0" : "-translate-y-1.5",
                            )}
                          >
                            {item.subItems.map((subItem, idx) => {
                              const SubIcon = SIDEBAR_SUB_ICONS[subItem.iconName];
                              const isLast = idx === item.subItems!.length - 1;
                              const isSubActive = Boolean(
                                subItem.targetView &&
                                currentResellerView === subItem.targetView &&
                                ((subItem.targetView === "routes" &&
                                  currentRoutesTab === subItem.subTab) ||
                                  (subItem.targetView === "clients" &&
                                    currentClientsTab === subItem.subTab)),
                              );

                              return (
                                <div key={subItem.id} className="relative flex items-center">
                                  <TreeConnector
                                    isLast={isLast}
                                    borderClassName={
                                      isDark ? "border-[#3c3c3c]" : "border-slate-200"
                                    }
                                  />
                                  <button
                                    type="button"
                                    tabIndex={isGroupExpanded ? 0 : -1}
                                    onClick={() => handleResellerSubItemClick(subItem)}
                                    aria-current={isSubActive ? "page" : undefined}
                                    className={cn(
                                      "focus-visible:outline-primary relative ml-3.5 flex flex-1 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11.5px] font-medium transition-colors focus-visible:outline-2",
                                      isSubActive
                                        ? isDark
                                          ? "text-[#4a94ec]"
                                          : "text-primary"
                                        : isDark
                                          ? "text-[#cccccc] hover:bg-[#2d2d30] hover:text-[#efefef]"
                                          : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
                                    )}
                                  >
                                    {isSubActive ? (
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
                                    <SubIcon
                                      className="relative z-10 size-3.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span className="relative z-10 truncate">{subItem.label}</span>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}
                    </div>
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
                      ? "border-[#3c3c3c] bg-[#191919] text-[#efefef] hover:border-[#4a94ec]/50"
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
                      ? "border-[#3c3c3c] bg-[#191919] hover:border-[#4a94ec]/50"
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
                          isDark ? "text-[#a1a1aa]" : "text-slate-500",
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
                      isDark ? "border-[#3c3c3c]" : "border-slate-100",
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
                          isDark ? "text-[#a1a1aa]" : "text-slate-500",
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
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Header */}
          <div
            className={cn(
              "relative z-20 flex h-12 shrink-0 items-center justify-between gap-2 border-b px-3 @[640px]:px-4",
              isDark ? "border-[#3c3c3c] bg-[#181818]" : "border-slate-200/80 bg-white",
            )}
          >
            <div className="flex min-w-0 shrink-0 items-center gap-2">
              <Image
                src={NEST_SMS_MOBILE_LOGO_SRC}
                alt="Nest SMS"
                width={26}
                height={16}
                className="h-4.5 w-auto @[1024px]:hidden"
              />
              <span className="truncate text-[13px] font-semibold tracking-tight @[640px]:text-sm">
                Nest SMS
              </span>
              <span
                className={cn(
                  "hidden items-center gap-1.5 text-[13px] @[640px]:inline-flex",
                  isDark ? "text-[#a1a1aa]" : "text-slate-500",
                )}
              >
                <span aria-hidden="true">/</span>
                <span className={cn("font-medium", isDark ? "text-[#efefef]" : "text-slate-700")}>
                  {isClientPortal ? "Admin Prasad" : RESELLER_DISCLOSURE.companyName}
                </span>
              </span>
            </div>

            <div className="relative hidden max-w-sm flex-1 @[640px]:block">
              <label htmlFor={searchInputId} className="sr-only">
                {isClientPortal
                  ? "Search sender IDs, templates, or contacts"
                  : "Search routes, messages, or clients"}
              </label>
              <Search
                className={cn(
                  "pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2",
                  isDark ? "text-[#a1a1aa]" : "text-slate-400",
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
                placeholder={
                  isClientPortal
                    ? currentClientView === "routes"
                      ? "Search by sender ID, organization, or status..."
                      : currentClientView === "templates"
                        ? "Search templates by name or status..."
                        : "Search or jump to..."
                    : currentResellerView === "clients"
                      ? "Search by name, email, phone, NID or citizenship no."
                      : "Search or jump to..."
                }
                className={cn(
                  "focus-visible:border-primary h-8 w-full rounded-lg border pr-14 pl-8 text-xs transition-colors outline-none",
                  isDark
                    ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#efefef] placeholder:text-[#a1a1aa]"
                    : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border px-1.5 py-0.5 text-[9.5px] font-medium",
                  isDark
                    ? "border-[#3c3c3c] bg-[#191919] text-[#a1a1aa]"
                    : "border-slate-200 bg-white text-slate-500",
                )}
              >
                Ctrl + K
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 @[640px]:gap-2">
              {isClientPortal ? (
                <button
                  type="button"
                  onClick={() => navigateClientView("send-sms")}
                  aria-label="Send SMS"
                  title="Send SMS"
                  className={cn(
                    "focus-visible:outline-primary grid size-7.5 place-items-center rounded-lg transition-colors focus-visible:outline-2",
                    isDark
                      ? "text-[#cccccc] hover:bg-[#2d2d30]"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  <Send className="size-3.5" aria-hidden="true" />
                </button>
              ) : (
                <>
                  <span
                    className={cn(
                      "hidden text-[11px] @[1280px]:inline",
                      isDark ? "text-[#a1a1aa]" : "text-slate-500",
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
                        ? "text-[#cccccc] hover:bg-[#2d2d30]"
                        : "text-slate-600 hover:bg-slate-100",
                    )}
                  >
                    <RefreshCw
                      className={cn("size-3.5", isRefreshing && "text-primary animate-spin")}
                      aria-hidden="true"
                    />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? "Switch preview to light mode" : "Switch preview to dark mode"}
                className={cn(
                  "focus-visible:outline-primary grid size-7.5 place-items-center overflow-hidden rounded-lg transition-colors focus-visible:outline-2",
                  isDark
                    ? "text-amber-300 hover:bg-[#2d2d30]"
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
                      ? "text-[#cccccc] hover:bg-[#2d2d30]"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  <Bell className="size-3.5" aria-hidden="true" />
                  {unreadCount > 0 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -right-0.5 grid min-w-3.5 place-items-center rounded-full bg-rose-500 px-1 text-[9px] leading-3.5 font-bold text-white"
                    >
                      {unreadCount}
                    </span>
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
                          ? "border-[#3c3c3c] bg-[#1c1c1c] text-[#efefef]"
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
                                        ? "hover:bg-[#2d2d30]"
                                        : "hover:bg-slate-50",
                                  )}
                                >
                                  <span className="font-semibold">{item.actor}</span>{" "}
                                  <span className={isDark ? "text-[#cccccc]" : "text-slate-600"}>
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
                                      isDark ? "text-[#a1a1aa]" : "text-slate-400",
                                    )}
                                  >
                                    {item.timeAgo} ago
                                  </span>
                                </button>
                              </li>
                            ))
                          : resellerNotifications.map((item) => (
                              <li key={item.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setResellerNotifications((items) =>
                                      items.map((entry) =>
                                        entry.id === item.id
                                          ? { ...entry, isUnread: false }
                                          : entry,
                                      ),
                                    );
                                    navigateResellerView(item.targetView);
                                  }}
                                  className={cn(
                                    "w-full rounded-lg p-2 text-left text-[11px] transition-colors",
                                    item.isUnread
                                      ? isDark
                                        ? "bg-[#4a94ec]/10 hover:bg-[#4a94ec]/15"
                                        : "bg-primary/5 hover:bg-primary/10"
                                      : isDark
                                        ? "hover:bg-[#2d2d30]"
                                        : "hover:bg-slate-50",
                                  )}
                                >
                                  <span className="font-semibold">{item.actor}</span>{" "}
                                  <span className={isDark ? "text-[#cccccc]" : "text-slate-600"}>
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
                                      isDark ? "text-[#a1a1aa]" : "text-slate-400",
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
                  "focus-visible:outline-primary hidden size-7.5 place-items-center rounded-lg transition-colors focus-visible:outline-2 @[640px]:grid",
                  isDark
                    ? "text-[#cccccc] hover:bg-[#2d2d30]"
                    : "text-slate-600 hover:bg-slate-100",
                )}
              >
                <Settings className="size-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handlePortalSwitch(isClientPortal ? "reseller" : "client")}
                title={
                  isClientPortal
                    ? "Switch to Reseller Portal preview"
                    : "Switch to Client Portal preview"
                }
                aria-label={
                  isClientPortal
                    ? "Client profile Admin Prasad, click to switch to Reseller preview"
                    : "Reseller profile Nest Partner Nepal, click to switch to Client preview"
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
                {isClientPortal ? "A" : "R"}
              </button>
            </div>
          </div>

          {/* Mobile Quick View Bar */}
          <div
            className={cn(
              "flex shrink-0 items-center gap-1.5 overflow-x-auto border-b px-3 py-1.5 @[1024px]:hidden",
              isDark ? "border-[#3c3c3c] bg-[#181818]" : "border-slate-200/80 bg-white/80",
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
                            ? "bg-[#2d2d30] text-[#cccccc]"
                            : "bg-slate-100 text-slate-600",
                      )}
                    >
                      {viewItem.label}
                    </button>
                  );
                })
              : RESELLER_QUICK_VIEWS.map((viewItem) => {
                  const isSelected = currentResellerView === viewItem.id;
                  return (
                    <button
                      key={viewItem.id}
                      type="button"
                      onClick={() => navigateResellerView(viewItem.id)}
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                        isSelected
                          ? "bg-primary-gradient text-white"
                          : isDark
                            ? "bg-[#2d2d30] text-[#cccccc]"
                            : "bg-slate-100 text-slate-600",
                      )}
                    >
                      {viewItem.label}
                    </button>
                  );
                })}
          </div>

          {/* Body Content */}
          <div
            data-lenis-prevent={isScrollEngaged || undefined}
            className={cn(
              "min-h-0 flex-1 overscroll-contain p-2.5 @[640px]:p-3.5",
              isScrollEngaged ? "overflow-y-auto" : "overflow-y-hidden",
            )}
          >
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
                      onShowToast={showToast}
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
                ) : currentResellerView === "dashboard" ? (
                  <>
                    <KpiCardsRow
                      scope="direct"
                      isDark={isDark}
                      onNavigate={navigateResellerView}
                      onShowToast={showToast}
                    />
                    <div className="grid grid-cols-1 gap-2.5 @[1024px]:grid-cols-[minmax(0,1fr)_225px] @[1280px]:grid-cols-[minmax(0,1fr)_250px]">
                      <div className="flex min-w-0 flex-col gap-2.5">
                        <OperationsRow
                          scope="direct"
                          isDark={isDark}
                          onNavigate={navigateResellerView}
                        />
                        <SmsTrafficPanel scope="direct" isDark={isDark} onShowToast={showToast} />
                      </div>
                      <DisclosurePanel isDark={isDark} />
                    </div>
                    <BottomOverviewRow
                      scope="direct"
                      isDark={isDark}
                      onNavigate={navigateResellerView}
                    />
                  </>
                ) : currentResellerView === "live-messages" ? (
                  <LiveMessagesView
                    searchQuery={searchQuery}
                    isDark={isDark}
                    onShowToast={showToast}
                  />
                ) : currentResellerView === "routes" ? (
                  <RoutesDetailView
                    activeTab={currentRoutesTab}
                    onTabChange={navigateRoutesTab}
                    searchQuery={searchQuery}
                    isDark={isDark}
                  />
                ) : (
                  <ClientsDirectoryView
                    activeTab={currentClientsTab}
                    onTabChange={navigateClientsTab}
                    searchQuery={searchQuery}
                    isDark={isDark}
                    onShowToast={showToast}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <p className={cn("mt-2.5 text-[10px]", isDark ? "text-[#a1a1aa]" : "text-slate-400")}>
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
