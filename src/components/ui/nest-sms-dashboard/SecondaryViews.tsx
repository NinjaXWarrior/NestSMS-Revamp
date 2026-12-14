"use client";

import { useState } from "react";
import { Activity, CheckCircle2, Clock, Radio, ShieldCheck, Users } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ALL_CLIENTS_MULTIPLIER,
  CLIENT_ACCOUNTS,
  formatCompactNumber,
  LIVE_MESSAGES,
  ROUTE_HEALTH_ROWS,
  type ClientScope,
} from "./data";
import {
  CARD_VARIANTS,
  HighlightMatch,
  ROW_VARIANTS,
  SlidingSegmentGroup,
  StatusDot,
} from "./MotionPrimitives";

export function LiveMessagesView({
  searchQuery,
  isDark,
}: {
  searchQuery: string;
  isDark: boolean;
}) {
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "OTP" | "Transactional" | "Promotional"
  >("all");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMessages = LIVE_MESSAGES.filter((item) => {
    if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
    if (!normalizedQuery) return true;
    const haystack =
      `${item.senderId} ${item.recipient} ${item.carrier} ${item.category} ${item.preview}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Live Messages Stream"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full",
              isDark ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-600",
            )}
          >
            <Radio className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">Live Message Stream</h3>
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
              Real-time dispatches across NTC &amp; Ncell carrier gateways
            </p>
          </div>
        </div>

        <SlidingSegmentGroup<"all" | "OTP" | "Transactional" | "Promotional">
          groupId="live-msg-filter"
          ariaLabel="Filter messages by category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          trackClassName={isDark ? "bg-slate-800" : "bg-slate-100"}
          activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
          activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
          idleTextClassName={
            isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
          }
          options={[
            { value: "all", label: "All" },
            { value: "OTP", label: "OTP" },
            { value: "Transactional", label: "Transactional" },
            { value: "Promotional", label: "Promotional" },
          ]}
        />
      </div>

      <ul className={cn("mt-3 divide-y", isDark ? "divide-slate-800" : "divide-slate-100")}>
        {filteredMessages.map((message, index) => (
          <motion.li
            key={message.id}
            custom={index}
            variants={ROW_VARIANTS}
            className={cn(
              "flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between",
            )}
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 font-semibold",
                    isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
                  )}
                >
                  <HighlightMatch text={message.senderId} query={searchQuery} isDark={isDark} />
                </span>
                <span className="font-medium tabular-nums">
                  <HighlightMatch text={message.recipient} query={searchQuery} isDark={isDark} />
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-medium",
                    message.carrier === "NTC"
                      ? isDark
                        ? "bg-[#4a94ec]/15 text-[#4a94ec]"
                        : "bg-primary/10 text-primary"
                      : isDark
                        ? "bg-violet-500/15 text-violet-300"
                        : "bg-violet-50 text-violet-700",
                  )}
                >
                  {message.carrier}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px]",
                    isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600",
                  )}
                >
                  {message.category}
                </span>
              </div>
              <p className={cn("truncate text-xs", isDark ? "text-slate-300" : "text-slate-600")}>
                <HighlightMatch text={message.preview} query={searchQuery} isDark={isDark} />
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 text-[11px]">
              <span
                className={cn(
                  "inline-flex items-center gap-1 font-medium",
                  message.status === "delivered" ? "text-emerald-600" : "text-amber-500",
                )}
              >
                {message.status === "delivered" ? (
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="size-3.5" aria-hidden="true" />
                )}
                <span className="capitalize">{message.status}</span>
              </span>
              <span className={cn("tabular-nums", isDark ? "text-slate-400" : "text-slate-500")}>
                {message.timestamp}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>

      {filteredMessages.length === 0 ? (
        <p className={cn("py-8 text-center text-xs", isDark ? "text-slate-400" : "text-slate-500")}>
          No live messages match your filter.
        </p>
      ) : null}
    </motion.section>
  );
}

export function RoutesDetailView({
  searchQuery,
  isDark,
}: {
  searchQuery: string;
  isDark: boolean;
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const routes = ROUTE_HEALTH_ROWS.filter(
    (row) =>
      !normalizedQuery ||
      row.name.toLowerCase().includes(normalizedQuery) ||
      row.carrier.toLowerCase().includes(normalizedQuery),
  );

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Sending Server Routes"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <Activity className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">Carrier Route Health &amp; Latency</h3>
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
              Live throughput and DLR telemetry across assigned Nepali telecom routes
            </p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium",
            isDark ? "bg-emerald-500/15 text-emerald-300" : "bg-emerald-50 text-emerald-700",
          )}
        >
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Failover Active
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <caption className="sr-only">Carrier route latency and organization assignments</caption>
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark
                  ? "border-slate-800 bg-slate-800/50 text-slate-400"
                  : "border-slate-200 bg-slate-50 text-slate-500",
              )}
            >
              <th scope="col" className="px-3 py-2 font-medium">
                Route Name
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Carrier
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Status
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Success Rate
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Avg Latency
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Assigned Orgs
              </th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-slate-800" : "divide-slate-100")}>
            {routes.map((route) => (
              <tr key={route.id} className={isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}>
                <td className="px-3 py-2 font-semibold">
                  <HighlightMatch text={route.name} query={searchQuery} isDark={isDark} />
                </td>
                <td className="px-3 py-2">{route.carrier}</td>
                <td className="px-3 py-2">
                  <StatusDot tone={route.statusTone} isDark={isDark}>
                    <span className="capitalize">{route.status}</span>
                  </StatusDot>
                </td>
                <td className="px-3 py-2 tabular-nums">
                  {route.successRate === null ? "—" : `${route.successRate.toFixed(1)}%`}
                </td>
                <td className="px-3 py-2 tabular-nums">
                  {route.latencyMs === null ? "—" : `${route.latencyMs} ms`}
                </td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {route.assignedOrganizations.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}

export function ClientsDirectoryView({
  scope,
  searchQuery,
  isDark,
}: {
  scope: ClientScope;
  searchQuery: string;
  isDark: boolean;
}) {
  const multiplier = scope === "all" ? ALL_CLIENTS_MULTIPLIER : 1;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const clients = CLIENT_ACCOUNTS.filter(
    (client) =>
      !normalizedQuery ||
      client.organizationName.toLowerCase().includes(normalizedQuery) ||
      client.tier.toLowerCase().includes(normalizedQuery),
  );

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Client Accounts Overview"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <Users className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">
              {scope === "all" ? "All Client & Reseller Accounts" : "Top Direct Client Accounts"}
            </h3>
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
              Active sender balances, message throughput, and billing tiers
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <caption className="sr-only">Client organization usage and wallet balances</caption>
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark
                  ? "border-slate-800 bg-slate-800/50 text-slate-400"
                  : "border-slate-200 bg-slate-50 text-slate-500",
              )}
            >
              <th scope="col" className="px-3 py-2 font-medium">
                Organization
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Tier
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Status
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Messages
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Wallet Balance
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Revenue
              </th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-slate-800" : "divide-slate-100")}>
            {clients.map((client) => (
              <tr
                key={client.id}
                className={isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}
              >
                <td className="px-3 py-2 font-semibold">
                  <HighlightMatch
                    text={client.organizationName}
                    query={searchQuery}
                    isDark={isDark}
                  />
                </td>
                <td className="px-3 py-2">{client.tier}</td>
                <td className="px-3 py-2">
                  <StatusDot tone={client.status === "active" ? "good" : "warning"} isDark={isDark}>
                    <span className="capitalize">{client.status}</span>
                  </StatusDot>
                </td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {formatCompactNumber(Math.round(client.messagesSent * multiplier))}
                </td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {formatCompactNumber(Math.round(client.walletBalance * multiplier), true)}
                </td>
                <td className="px-3 py-2 text-right font-medium tabular-nums">
                  {formatCompactNumber(Math.round(client.revenue * multiplier), true)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
