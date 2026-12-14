"use client";

import { BarChart3, ChevronRight, CircleAlert, Wallet } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ALL_CLIENTS_MULTIPLIER,
  ATTENTION_ITEMS,
  FINANCIAL_OVERVIEW_TILES,
  formatCompactNumber,
  WALLET_ACTIVITY_ROWS,
  type ClientScope,
  type DashboardView,
} from "./data";
import { CARD_VARIANTS, StatusDot } from "./MotionPrimitives";

export function BottomOverviewRow({
  scope,
  isDark,
  onNavigate,
}: {
  scope: ClientScope;
  isDark: boolean;
  onNavigate: (view: DashboardView) => void;
}) {
  const multiplier = scope === "all" ? ALL_CLIENTS_MULTIPLIER : 1;
  const topupsAmount = Math.round(WALLET_ACTIVITY_ROWS[0]!.amount * multiplier);
  const smsChargesAmount = Math.round(WALLET_ACTIVITY_ROWS[1]!.amount * multiplier);
  const netMovement = topupsAmount - smsChargesAmount;

  return (
    <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-[1.45fr_1fr_0.9fr]">
      <motion.section
        variants={CARD_VARIANTS}
        aria-label="Financial Overview"
        className={cn(
          "rounded-xl border p-3.5",
          isDark
            ? "border-slate-800 bg-slate-900/90 text-slate-100"
            : "border-slate-200/90 bg-white text-slate-900",
        )}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-6.5 items-center justify-center rounded-full",
                isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
              )}
            >
              <BarChart3 className="size-3.5" aria-hidden="true" />
            </span>
            <h3 className="text-[12.5px] font-semibold">Financial Overview</h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("clients")}
            className={cn(
              "text-[11px] font-medium hover:underline",
              isDark ? "text-[#4a94ec]" : "text-primary",
            )}
          >
            View details
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {FINANCIAL_OVERVIEW_TILES.map((tile) => (
            <div
              key={tile.label}
              className={cn(
                "rounded-lg border p-2",
                isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200/80 bg-slate-50/70",
              )}
            >
              <p
                className={cn("truncate text-[10px]", isDark ? "text-slate-400" : "text-slate-500")}
              >
                {tile.label}
              </p>
              <p className="mt-1 text-xs font-semibold whitespace-nowrap tabular-nums">
                {formatCompactNumber(Math.round(tile.value * multiplier), true)}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={CARD_VARIANTS}
        aria-label="Wallet Activity (Today)"
        className={cn(
          "rounded-xl border p-3.5",
          isDark
            ? "border-slate-800 bg-slate-900/90 text-slate-100"
            : "border-slate-200/90 bg-white text-slate-900",
        )}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-6.5 items-center justify-center rounded-full",
                isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
              )}
            >
              <Wallet className="size-3.5" aria-hidden="true" />
            </span>
            <h3 className="text-[12.5px] font-semibold">Wallet Activity (Today)</h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("clients")}
            className={cn(
              "text-[11px] font-medium hover:underline",
              isDark ? "text-[#4a94ec]" : "text-primary",
            )}
          >
            View all
          </button>
        </div>

        <div
          className={cn("divide-y text-[11px]", isDark ? "divide-slate-800" : "divide-slate-100")}
        >
          {WALLET_ACTIVITY_ROWS.map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-2 py-1.5">
              <span className={isDark ? "text-slate-400" : "text-slate-500"}>{row.label}</span>
              <span className="font-medium tabular-nums">
                {formatCompactNumber(Math.round(row.amount * multiplier), true)}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between gap-2 pt-1.5 font-medium">
            <span className={isDark ? "text-slate-400" : "text-slate-500"}>Net movement</span>
            <span className="text-emerald-600 tabular-nums">
              +{formatCompactNumber(netMovement, true)}
            </span>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={CARD_VARIANTS}
        aria-label="Needs Attention"
        className={cn(
          "rounded-xl border p-3.5",
          isDark
            ? "border-slate-800 bg-slate-900/90 text-slate-100"
            : "border-slate-200/90 bg-white text-slate-900",
        )}
      >
        <div className="mb-2 flex items-center gap-2">
          <span
            className={cn(
              "flex size-6.5 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <CircleAlert className="size-3.5" aria-hidden="true" />
          </span>
          <h3 className="text-[12.5px] font-semibold">Needs Attention</h3>
        </div>

        <ul className="space-y-1">
          {ATTENTION_ITEMS.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => onNavigate(item.targetView)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-md px-1.5 py-1 text-left text-[11px] transition-colors",
                  isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-50",
                )}
              >
                <StatusDot tone={item.severity === "urgent" ? "bad" : "warning"} isDark={isDark}>
                  <span className="truncate">{item.label}</span>
                </StatusDot>
                <ChevronRight className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </motion.section>
    </div>
  );
}
