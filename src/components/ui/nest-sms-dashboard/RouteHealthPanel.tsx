"use client";

import { Activity } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ROUTE_HEALTH_ROWS, type DashboardView } from "./data";
import { CARD_VARIANTS, HighlightMatch, StatusDot } from "./MotionPrimitives";

export function RouteHealthPanel({
  searchQuery,
  isDark,
  onNavigate,
}: {
  searchQuery: string;
  isDark: boolean;
  onNavigate: (view: DashboardView) => void;
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRows = ROUTE_HEALTH_ROWS.filter(
    (row) =>
      !normalizedQuery ||
      row.name.toLowerCase().includes(normalizedQuery) ||
      row.status.toLowerCase().includes(normalizedQuery) ||
      row.carrier.toLowerCase().includes(normalizedQuery),
  );

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Route Health"
      className={cn(
        "flex min-w-0 flex-col rounded-xl border p-3.5",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <Activity className="size-3.5" aria-hidden="true" />
          </span>
          <h3 className="text-[13px] font-semibold">Route Health</h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("routes")}
          className={cn(
            "focus-visible:outline-primary text-[11px] font-medium hover:underline focus-visible:outline-2",
            isDark ? "text-[#4a94ec]" : "text-primary",
          )}
        >
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[11px]">
          <caption className="sr-only">Route health and delivery performance</caption>
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark
                  ? "border-slate-800 bg-slate-800/50 text-slate-400"
                  : "border-slate-200/80 bg-slate-50 text-slate-500",
              )}
            >
              <th scope="col" className="px-2 py-1.5 font-medium">
                Route
              </th>
              <th scope="col" className="px-2 py-1.5 font-medium">
                Status
              </th>
              <th scope="col" className="px-2 py-1.5 font-medium">
                Success rate
              </th>
              <th scope="col" className="px-2 py-1.5 text-right font-medium">
                Assigned orgs
              </th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-slate-800/80" : "divide-slate-100")}>
            {filteredRows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  "transition-colors",
                  isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50/80",
                )}
              >
                <td className="px-2 py-1.5 font-medium whitespace-nowrap">
                  <HighlightMatch text={row.name} query={searchQuery} isDark={isDark} />
                </td>
                <td className="px-2 py-1.5 whitespace-nowrap">
                  <StatusDot tone={row.statusTone} isDark={isDark}>
                    <span className="capitalize">{row.status}</span>
                  </StatusDot>
                </td>
                <td className="px-2 py-1.5 whitespace-nowrap tabular-nums">
                  {row.successRate === null ? "—" : `${row.successRate.toFixed(1)}%`}
                </td>
                <td className="px-2 py-1.5 text-right whitespace-nowrap tabular-nums">
                  {row.assignedOrganizations.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredRows.length === 0 ? (
        <p
          className={cn(
            "py-6 text-center text-[11px]",
            isDark ? "text-slate-500" : "text-slate-400",
          )}
        >
          No routes match your search.
        </p>
      ) : null}

      <p className={cn("mt-auto pt-3 text-[10px]", isDark ? "text-slate-500" : "text-slate-400")}>
        Success rate · last 15 minutes · blocked clients excluded
      </p>
    </motion.section>
  );
}
