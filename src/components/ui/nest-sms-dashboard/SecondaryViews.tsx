"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUpDown,
  Calendar,
  CalendarClock,
  Check,
  Clock,
  IdCard,
  ListFilter,
  MessageSquare,
  MoreVertical,
  Plus,
  RefreshCw,
  Search,
  Send,
  SlidersHorizontal,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  LIVE_MESSAGES,
  RESELLER_BUSINESS_CLIENTS,
  RESELLER_DEDICATED_ROUTES,
  RESELLER_SHARED_ROUTES,
  RESELLER_SUB_RESELLERS,
  type LiveMessageItem,
  type ResellerClientsTab,
  type ResellerRoutesTab,
} from "./data";
import {
  CARD_VARIANTS,
  HighlightMatch,
  ROW_VARIANTS,
  SlidingSegmentGroup,
} from "./MotionPrimitives";

type MessageStatusFilter = "all" | LiveMessageItem["status"];
type ClientStatusFilter = "all" | "Verified" | "Unverified";

interface LiveKpiStat {
  key: string;
  label: string;
  value: string;
  sublabel: string;
  icon: LucideIcon;
  iconClassName: string;
}

export function LiveMessagesView({
  searchQuery,
  isDark,
  onShowToast,
}: {
  searchQuery: string;
  isDark: boolean;
  onShowToast?: (message: string) => void;
}) {
  const [statusFilter, setStatusFilter] = useState<MessageStatusFilter>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [orgQuery, setOrgQuery] = useState("");
  const [isLiveConnected, setIsLiveConnected] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const normalizedGlobal = searchQuery.trim().toLowerCase();
  const normalizedOrg = orgQuery.trim().toLowerCase();

  const filteredMessages = LIVE_MESSAGES.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (normalizedOrg && !item.organization.toLowerCase().includes(normalizedOrg)) return false;
    if (!normalizedGlobal) return true;
    const haystack =
      `${item.date} ${item.organization} ${item.recipient} ${item.senderId} ${item.preview} ${item.status}`.toLowerCase();
    return haystack.includes(normalizedGlobal);
  });

  const sentCount = filteredMessages.filter((m) => m.status === "sent").length;
  const pendingCount = filteredMessages.filter((m) => m.status === "pending").length;
  const scheduledCount = filteredMessages.filter((m) => m.status === "scheduled").length;
  const failedCount = filteredMessages.filter((m) => m.status === "failed").length;
  const totalCredits = filteredMessages.reduce((acc, m) => acc + m.credits, 0);
  const totalCost = filteredMessages.reduce((acc, m) => acc + m.cost, 0);

  const kpiStats: LiveKpiStat[] = [
    {
      key: "total",
      label: "TOTAL SMS",
      value: String(filteredMessages.length),
      sublabel: "All observed messages",
      icon: MessageSquare,
      iconClassName: isDark ? "text-[#4a94ec]" : "text-primary",
    },
    {
      key: "sent",
      label: "SENT",
      value: String(sentCount),
      sublabel: "Delivery confirmed or sent",
      icon: Send,
      iconClassName: "text-emerald-500",
    },
    {
      key: "pending",
      label: "PENDING / OTHER",
      value: String(pendingCount),
      sublabel: "Awaiting final state",
      icon: Clock,
      iconClassName: "text-amber-500",
    },
    {
      key: "scheduled",
      label: "SCHEDULED",
      value: String(scheduledCount),
      sublabel: "Queued for future delivery",
      icon: CalendarClock,
      iconClassName: "text-violet-500",
    },
    {
      key: "failed",
      label: "FAILED",
      value: String(failedCount),
      sublabel: "Requires intervention",
      icon: AlertTriangle,
      iconClassName: "text-rose-500",
    },
    {
      key: "credits",
      label: "TOTAL CREDITS",
      value: String(totalCredits),
      sublabel: "SMS credits spent",
      icon: Activity,
      iconClassName: isDark ? "text-[#4a94ec]" : "text-primary",
    },
    {
      key: "cost",
      label: "TOTAL COST",
      value: `Rs. ${totalCost.toFixed(2)}`,
      sublabel: "Realtime spend footprint",
      icon: Wallet,
      iconClassName: "text-indigo-500",
    },
  ];

  const handleManualRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      onShowToast?.("Live message stream synced");
    }, 500);
  };

  return (
    <div className="space-y-2.5">
      {/* Row 1: 7 Live Message KPI Summary Cards */}
      <div className="grid grid-cols-2 gap-2 @[640px]:grid-cols-4 @[1280px]:grid-cols-7">
        {kpiStats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <motion.div
              key={stat.key}
              variants={CARD_VARIANTS}
              className={cn(
                "flex min-w-0 flex-col justify-between rounded-xl border p-2.5",
                isDark
                  ? "border-white/10 bg-[#191919] text-[#efefef]"
                  : "border-slate-200/90 bg-white text-slate-900",
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span
                  className={cn(
                    "truncate text-[9.5px] font-semibold tracking-wide uppercase",
                    isDark ? "text-[#a1a1aa]" : "text-slate-500",
                  )}
                >
                  {stat.label}
                </span>
                <IconComponent
                  className={cn("size-3.5 shrink-0", stat.iconClassName)}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 truncate text-lg leading-tight font-bold tracking-tight tabular-nums">
                {stat.value}
              </p>
              <p
                className={cn(
                  "mt-1 truncate text-[10px]",
                  isDark ? "text-[#a1a1aa]" : "text-slate-500",
                )}
              >
                {stat.sublabel}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Row 2 & 3: Toolbar + 8-column Live Messages Table */}
      <motion.section
        variants={CARD_VARIANTS}
        aria-label="Live Messages Stream"
        className={cn(
          "rounded-xl border p-3.5",
          isDark
            ? "border-white/10 bg-[#191919] text-[#efefef]"
            : "border-slate-200/90 bg-white text-slate-900",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              aria-expanded={showFilters}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                showFilters || statusFilter !== "all"
                  ? isDark
                    ? "border-[#4a94ec]/40 bg-[#4a94ec]/15 text-[#4a94ec]"
                    : "border-primary/40 bg-primary/10 text-primary"
                  : isDark
                    ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
              )}
            >
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <div className="relative">
              <Search
                className={cn(
                  "pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2",
                  isDark ? "text-[#a1a1aa]" : "text-slate-400",
                )}
                aria-hidden="true"
              />
              <input
                type="search"
                value={orgQuery}
                onChange={(event) => setOrgQuery(event.target.value)}
                placeholder="Organization"
                aria-label="Filter by organization"
                className={cn(
                  "focus-visible:border-primary h-8 w-36 rounded-lg border pr-8 pl-2.5 text-xs transition-colors outline-none @[640px]:w-44",
                  isDark
                    ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#efefef] placeholder:text-[#a1a1aa]"
                    : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
                )}
              />
            </div>

            <button
              type="button"
              onClick={() =>
                onShowToast?.("Custom date-time window filtering is available in the live portal")
              }
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                isDark
                  ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
              )}
            >
              <Calendar className="size-3.5 opacity-70" aria-hidden="true" />
              <span>Dec 15, 2026 – Now</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => setIsLiveConnected((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-medium transition-colors",
                isLiveConnected
                  ? isDark
                    ? "text-emerald-400 hover:bg-emerald-500/10"
                    : "text-emerald-700 hover:bg-emerald-50"
                  : isDark
                    ? "text-[#a1a1aa] hover:bg-[#2d2d30]"
                    : "text-slate-500 hover:bg-slate-100",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full",
                  isLiveConnected ? "bg-emerald-500 motion-safe:animate-pulse" : "bg-slate-400",
                )}
              />
              <span>{isLiveConnected ? "Live" : "Paused"}</span>
            </button>

            <button
              type="button"
              onClick={handleManualRefresh}
              aria-label="Sync live messages"
              className={cn(
                "grid size-6.5 place-items-center rounded-md transition-colors",
                isDark
                  ? "text-[#a1a1aa] hover:bg-[#2d2d30] hover:text-[#efefef]"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-800",
              )}
            >
              <RefreshCw
                className={cn("size-3.5", isRefreshing && "text-primary animate-spin")}
                aria-hidden="true"
              />
            </button>

            <span
              className={cn("hidden @[640px]:inline", isDark ? "text-[#a1a1aa]" : "text-slate-500")}
            >
              Updated just now
            </span>
          </div>
        </div>

        {showFilters ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <SlidingSegmentGroup<MessageStatusFilter>
              groupId="reseller-live-msg-status"
              ariaLabel="Filter messages by status"
              value={statusFilter}
              onChange={setStatusFilter}
              trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
              activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
              activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
              idleTextClassName={
                isDark
                  ? "text-[#a1a1aa] hover:text-[#efefef]"
                  : "text-slate-600 hover:text-slate-900"
              }
              options={[
                { value: "all", label: "All" },
                { value: "sent", label: "Sent" },
                { value: "pending", label: "Pending" },
                { value: "scheduled", label: "Scheduled" },
                { value: "failed", label: "Failed" },
              ]}
            />
          </div>
        ) : null}

        <div
          className={cn(
            "mt-3 overflow-x-auto rounded-lg border",
            isDark ? "border-[#3c3c3c]" : "border-slate-200/90",
          )}
        >
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <caption className="sr-only">Reseller live SMS dispatch stream</caption>
            <thead>
              <tr
                className={cn(
                  "border-b",
                  isDark
                    ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                    : "border-slate-200 bg-slate-50 text-slate-500",
                )}
              >
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Date <ArrowDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Organization <ArrowUpDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Recipient
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Sender
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  Content
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium whitespace-nowrap">
                  Credits
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium whitespace-nowrap">
                  Cost
                </th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
              {filteredMessages.map((message, index) => (
                <motion.tr
                  key={message.id}
                  custom={index}
                  variants={ROW_VARIANTS}
                  className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50/80"}
                >
                  <td
                    className={cn(
                      "px-3 py-2 whitespace-nowrap tabular-nums",
                      isDark ? "text-[#a1a1aa]" : "text-slate-500",
                    )}
                  >
                    {message.date}
                  </td>
                  <td className="px-3 py-2 font-medium whitespace-nowrap">
                    <HighlightMatch
                      text={message.organization}
                      query={orgQuery || searchQuery}
                      isDark={isDark}
                    />
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap tabular-nums">
                    <HighlightMatch text={message.recipient} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[11px] font-semibold",
                        isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
                      )}
                    >
                      <HighlightMatch text={message.senderId} query={searchQuery} isDark={isDark} />
                    </span>
                  </td>
                  <td
                    className={cn(
                      "max-w-[240px] truncate px-3 py-2",
                      isDark ? "text-[#cccccc]" : "text-slate-600",
                    )}
                  >
                    <HighlightMatch text={message.preview} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium capitalize",
                        message.status === "sent"
                          ? isDark
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-emerald-50 text-emerald-700"
                          : message.status === "pending"
                            ? isDark
                              ? "bg-amber-500/15 text-amber-300"
                              : "bg-amber-50 text-amber-700"
                            : message.status === "scheduled"
                              ? isDark
                                ? "bg-violet-500/15 text-violet-300"
                                : "bg-violet-50 text-violet-700"
                              : isDark
                                ? "bg-rose-500/15 text-rose-300"
                                : "bg-rose-50 text-rose-700",
                      )}
                    >
                      {message.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right font-medium whitespace-nowrap tabular-nums">
                    {message.credits}
                  </td>
                  <td className="px-3 py-2 text-right font-medium whitespace-nowrap tabular-nums">
                    Rs. {message.cost.toFixed(2)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filteredMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
              <MessageSquare
                className={cn("size-7", isDark ? "text-[#a1a1aa]/50" : "text-slate-300")}
                aria-hidden="true"
              />
              <p className={cn("text-xs", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
                No messages found.
              </p>
            </div>
          ) : null}
        </div>
      </motion.section>
    </div>
  );
}

export function RoutesDetailView({
  activeTab,
  onTabChange,
  searchQuery,
  isDark,
}: {
  activeTab: ResellerRoutesTab;
  onTabChange: (tab: ResellerRoutesTab) => void;
  searchQuery: string;
  isDark: boolean;
}) {
  const [pendingOnly, setPendingOnly] = useState(false);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const sharedRoutes = RESELLER_SHARED_ROUTES.filter(
    (row) => !normalizedQuery || row.senderId.toLowerCase().includes(normalizedQuery),
  );

  const pendingDedicatedCount = RESELLER_DEDICATED_ROUTES.filter(
    (row) => row.status === "Pending",
  ).length;

  const dedicatedRoutes = RESELLER_DEDICATED_ROUTES.filter((row) => {
    if (pendingOnly && row.status !== "Pending") return false;
    if (!normalizedQuery) return true;
    return (
      row.clientOrganization.toLowerCase().includes(normalizedQuery) ||
      row.senderId.toLowerCase().includes(normalizedQuery) ||
      row.allocation.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Reseller Sender Routes"
      className={cn(
        "rounded-xl border p-3.5",
        isDark
          ? "border-white/10 bg-[#191919] text-[#efefef]"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <SlidingSegmentGroup<ResellerRoutesTab>
          groupId="reseller-routes-tab"
          ariaLabel="Switch route type"
          value={activeTab}
          onChange={onTabChange}
          trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
          activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
          activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
          idleTextClassName={
            isDark ? "text-[#a1a1aa] hover:text-[#efefef]" : "text-slate-600 hover:text-slate-900"
          }
          options={[
            { value: "shared", label: "Shared" },
            { value: "dedicated", label: "Dedicated" },
          ]}
        />

        {activeTab === "dedicated" ? (
          <button
            type="button"
            onClick={() => setPendingOnly((prev) => !prev)}
            aria-pressed={pendingOnly}
            className={cn(
              "inline-flex h-8 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium transition-colors",
              pendingOnly
                ? isDark
                  ? "border-[#4a94ec]/50 bg-[#4a94ec]/15 text-[#4a94ec]"
                  : "border-primary/40 bg-primary/10 text-primary"
                : isDark
                  ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
            )}
          >
            <ListFilter className="size-3.5" aria-hidden="true" />
            <span
              className={cn(
                "py-0.2 rounded border px-1.5 text-[10.5px] font-semibold tabular-nums",
                pendingOnly
                  ? isDark
                    ? "border-[#4a94ec]/40 bg-[#4a94ec]/20 text-[#4a94ec]"
                    : "border-primary/40 text-primary bg-white"
                  : isDark
                    ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                    : "border-amber-300 bg-amber-50 text-amber-700",
              )}
            >
              {pendingDedicatedCount}
            </span>
            <span>Pending</span>
          </button>
        ) : null}
      </div>

      {activeTab === "shared" ? (
        <div
          className={cn(
            "mt-3 overflow-x-auto rounded-lg border",
            isDark ? "border-[#3c3c3c]" : "border-slate-200/90",
          )}
        >
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <caption className="sr-only">Shared sender IDs available for reseller clients</caption>
            <thead>
              <tr
                className={cn(
                  "border-b",
                  isDark
                    ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                    : "border-slate-200 bg-slate-50 text-slate-500",
                )}
              >
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Sender ID <ArrowUpDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Created At <ArrowDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Default
                </th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
              {sharedRoutes.map((route) => (
                <tr
                  key={route.id}
                  className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50/80"}
                >
                  <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                    <HighlightMatch text={route.senderId} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                        isDark
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-emerald-50 text-emerald-700",
                      )}
                    >
                      {route.status}
                    </span>
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap",
                      isDark ? "text-[#cccccc]" : "text-slate-700",
                    )}
                  >
                    {route.createdAt}
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap",
                      isDark ? "text-[#cccccc]" : "text-slate-700",
                    )}
                  >
                    {route.isDefault ? "Yes" : "No"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div
          className={cn(
            "mt-3 overflow-x-auto rounded-lg border",
            isDark ? "border-[#3c3c3c]" : "border-slate-200/90",
          )}
        >
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <caption className="sr-only">Dedicated sender ID allocations and requests</caption>
            <thead>
              <tr
                className={cn(
                  "border-b",
                  isDark
                    ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                    : "border-slate-200 bg-slate-50 text-slate-500",
                )}
              >
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Client Organization <ArrowUpDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Sender ID <ArrowUpDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Allocation
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Created At <ArrowDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
              {dedicatedRoutes.map((route) => (
                <tr
                  key={route.id}
                  className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50/80"}
                >
                  <td className="px-3 py-2.5 font-medium whitespace-nowrap">
                    <HighlightMatch
                      text={route.clientOrganization}
                      query={searchQuery}
                      isDark={isDark}
                    />
                  </td>
                  <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                    <HighlightMatch text={route.senderId} query={searchQuery} isDark={isDark} />
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap",
                      isDark ? "text-[#cccccc]" : "text-slate-600",
                    )}
                  >
                    {route.allocation}
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                        route.status === "Active"
                          ? isDark
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-emerald-50 text-emerald-700"
                          : isDark
                            ? "bg-amber-500/15 text-amber-300"
                            : "bg-amber-50 text-amber-700",
                      )}
                    >
                      {route.status}
                    </span>
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap",
                      isDark ? "text-[#cccccc]" : "text-slate-700",
                    )}
                  >
                    {route.createdAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {dedicatedRoutes.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
              <IdCard
                className={cn("size-7", isDark ? "text-[#a1a1aa]/50" : "text-slate-300")}
                aria-hidden="true"
              />
              <p className={cn("text-xs", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
                No dedicated sender ID requests found.
              </p>
            </div>
          ) : null}
        </div>
      )}
    </motion.section>
  );
}

export function ClientsDirectoryView({
  activeTab,
  onTabChange,
  searchQuery,
  isDark,
  onShowToast,
}: {
  activeTab: ResellerClientsTab;
  onTabChange: (tab: ResellerClientsTab) => void;
  searchQuery: string;
  isDark: boolean;
  onShowToast?: (message: string) => void;
}) {
  const [statusFilter, setStatusFilter] = useState<ClientStatusFilter>("all");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const roster = activeTab === "business" ? RESELLER_BUSINESS_CLIENTS : RESELLER_SUB_RESELLERS;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const clients = roster.filter((client) => {
    if (statusFilter !== "all" && client.status !== statusFilter) return false;
    if (!normalizedQuery) return true;
    const haystack =
      `${client.id} ${client.companyName} ${client.firstName} ${client.lastName} ${client.email}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const cycleStatusFilter = () => {
    setStatusFilter((prev) =>
      prev === "all" ? "Verified" : prev === "Verified" ? "Unverified" : "all",
    );
  };

  const visibleIds = clients.map((c) => c.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleRow = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label={activeTab === "business" ? "Business Clients" : "Sub-Reseller Clients"}
      className={cn(
        "rounded-xl border p-3.5",
        isDark
          ? "border-white/10 bg-[#191919] text-[#efefef]"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <SlidingSegmentGroup<ResellerClientsTab>
            groupId="reseller-clients-tab"
            ariaLabel="Switch client type"
            value={activeTab}
            onChange={(nextTab) => {
              onTabChange(nextTab);
              setSelectedIds([]);
            }}
            trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
            activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
            activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
            idleTextClassName={
              isDark ? "text-[#a1a1aa] hover:text-[#efefef]" : "text-slate-600 hover:text-slate-900"
            }
            options={[
              { value: "business", label: "Business" },
              { value: "reseller", label: "Reseller" },
            ]}
          />

          <button
            type="button"
            onClick={cycleStatusFilter}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
              statusFilter !== "all"
                ? isDark
                  ? "border-[#4a94ec]/40 bg-[#4a94ec]/15 text-[#4a94ec]"
                  : "border-primary/40 bg-primary/10 text-primary"
                : isDark
                  ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
            )}
          >
            <ListFilter className="size-3.5" aria-hidden="true" />
            <span>{statusFilter === "all" ? "Status" : `Status: ${statusFilter}`}</span>
          </button>

          <button
            type="button"
            onClick={() => onShowToast?.("Date range filtering is available in the live portal")}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
              isDark
                ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
            )}
          >
            <Calendar className="size-3.5 opacity-70" aria-hidden="true" />
            <span>Select Date</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onShowToast?.(
              activeTab === "business"
                ? "New Business Client onboarding is available in the live portal"
                : "New Sub-Reseller onboarding is available in the live portal",
            )
          }
          className="bg-primary-gradient hover:bg-primary-gradient-hover inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white shadow-xs transition-colors"
        >
          <span>{activeTab === "business" ? "Add New Client" : "Add New Reseller"}</span>
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <div
        className={cn(
          "mt-3 overflow-x-auto rounded-lg border",
          isDark ? "border-[#3c3c3c]" : "border-slate-200/90",
        )}
      >
        <table className="w-full min-w-[860px] border-collapse text-left text-xs">
          <caption className="sr-only">
            {activeTab === "business" ? "Direct business clients" : "Sub-reseller partner accounts"}
          </caption>
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark
                  ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                  : "border-slate-200 bg-slate-50 text-slate-500",
              )}
            >
              <th scope="col" className="w-8 px-3 py-2">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={allVisibleSelected}
                  aria-label="Select all visible clients"
                  onClick={toggleAllVisible}
                  className={cn(
                    "grid size-4 place-items-center rounded border transition-colors",
                    allVisibleSelected
                      ? "border-primary bg-primary text-white"
                      : isDark
                        ? "border-[#3c3c3c] bg-[#0a0a0a]"
                        : "border-slate-300 bg-white",
                  )}
                >
                  {allVisibleSelected ? <Check className="size-2.5" aria-hidden="true" /> : null}
                </button>
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                ID
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  Company Name <ArrowUpDown className="size-3" aria-hidden="true" />
                </span>
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                First Name
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                Last Name
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                Email
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                Rate
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                SMS Unit
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  Created At <ArrowDown className="size-3" aria-hidden="true" />
                </span>
              </th>
              <th scope="col" className="px-2.5 py-2 font-medium whitespace-nowrap">
                Status
              </th>
              <th scope="col" className="px-2.5 py-2 text-right font-medium whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
            {clients.map((client) => {
              const isChecked = selectedIds.includes(client.id);
              return (
                <tr
                  key={client.id}
                  className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50/80"}
                >
                  <td className="px-3 py-2.5">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      aria-label={`Select ${client.companyName}`}
                      onClick={() => toggleRow(client.id)}
                      className={cn(
                        "grid size-4 place-items-center rounded border transition-colors",
                        isChecked
                          ? "border-primary bg-primary text-white"
                          : isDark
                            ? "border-[#3c3c3c] bg-[#0a0a0a]"
                            : "border-slate-300 bg-white",
                      )}
                    >
                      {isChecked ? <Check className="size-2.5" aria-hidden="true" /> : null}
                    </button>
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap tabular-nums">{client.id}</td>
                  <td className="px-2.5 py-2.5 font-medium whitespace-nowrap">
                    <HighlightMatch text={client.companyName} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap">
                    <HighlightMatch text={client.firstName} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap">
                    <HighlightMatch text={client.lastName} query={searchQuery} isDark={isDark} />
                  </td>
                  <td
                    className={cn(
                      "max-w-[165px] truncate px-2.5 py-2.5",
                      isDark ? "text-[#cccccc]" : "text-slate-600",
                    )}
                  >
                    <HighlightMatch text={client.email} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap tabular-nums">
                    {client.rate.toFixed(2)}
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap tabular-nums">
                    <span className="font-medium">{client.creditsLabel}</span>
                    {client.balanceLabel ? (
                      <span className={cn("ml-1.5", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
                        {client.balanceLabel}
                      </span>
                    ) : null}
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap tabular-nums">
                    {client.createdAt}
                  </td>
                  <td className="px-2.5 py-2.5 whitespace-nowrap">
                    <span
                      className={cn(
                        "font-medium",
                        client.status === "Verified" ? "text-emerald-600" : "text-amber-500",
                      )}
                    >
                      {client.status}
                    </span>
                  </td>
                  <td className="px-2.5 py-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        onShowToast?.(
                          `Manage ${client.companyName} profile, tier rate & wallet in live portal`,
                        )
                      }
                      aria-label={`Actions for ${client.companyName}`}
                      className={cn(
                        "inline-flex size-6 items-center justify-center rounded-md transition-colors",
                        isDark
                          ? "text-[#a1a1aa] hover:bg-[#2d2d30] hover:text-[#efefef]"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800",
                      )}
                    >
                      <MoreVertical className="size-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {clients.length === 0 ? (
          <p
            className={cn(
              "py-10 text-center text-xs",
              isDark ? "text-[#a1a1aa]" : "text-slate-500",
            )}
          >
            No matching {activeTab === "business" ? "business clients" : "reseller accounts"} found.
          </p>
        ) : null}
      </div>
    </motion.section>
  );
}
