"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Banknote,
  Contact,
  FileText,
  IdCard,
  MessageSquareText,
  Percent,
  Plus,
  Presentation,
  Send,
  ShieldCheck,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  CLIENT_ACCOUNT_MANAGER,
  CLIENT_ACCOUNT_STATS,
  CLIENT_AMOUNT_SPENT_BY_PERIOD,
  CLIENT_CREDITS_USED_BY_PERIOD,
  CLIENT_KYC_ROWS,
  CLIENT_QUICK_STATS_BY_PERIOD,
  CLIENT_SENDER_IDS,
  CLIENT_SMS_SENT_BY_PERIOD,
  CLIENT_USAGE_BREAKDOWN,
  CLIENT_WALLET_SUMMARY,
  CLIENT_WEEKLY_ANALYSIS,
  formatCompactNumber,
  formatFullNumber,
  type ClientSmsPeriod,
  type ClientDashboardView as ClientViewKey,
  type DashboardPeriod,
  type SparklinePoint,
} from "./data";
import {
  AnimatedCompactValue,
  CARD_VARIANTS,
  EASE_OUT,
  HighlightMatch,
  SlidingSegmentGroup,
} from "./MotionPrimitives";

function MiniSparkBars({
  points,
  isCurrency,
  isDark,
  barClassName,
  activeBarClassName,
}: {
  points: SparklinePoint[];
  isCurrency?: boolean;
  isDark: boolean;
  barClassName: string;
  activeBarClassName: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const maxPoint = Math.max(...points.map((point) => point.value), 1);

  return (
    <div
      className="relative flex h-8 w-20 shrink-0 items-end gap-[3px]"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {points.map((point, index) => {
        const heightPercent = Math.max(16, Math.round((point.value / maxPoint) * 100));
        const isActive = hoveredIndex === index;
        return (
          <button
            key={`${point.bucket}-${index}`}
            type="button"
            aria-label={`${point.bucket}: ${formatCompactNumber(point.value, isCurrency)}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            className="focus-visible:outline-primary flex h-full flex-1 items-end rounded-t-xs focus-visible:outline-1"
          >
            <motion.span
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 0.45,
                ease: EASE_OUT,
                delay: shouldReduceMotion ? 0 : 0.08 + index * 0.03,
              }}
              style={{ height: `${heightPercent}%` }}
              className={cn(
                "w-full origin-bottom rounded-t-[2px] transition-colors",
                isActive ? activeBarClassName : barClassName,
              )}
            />
          </button>
        );
      })}

      <AnimatePresence>
        {hoveredIndex !== null && points[hoveredIndex] ? (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.96 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className={cn(
              "pointer-events-none absolute -top-8 right-0 z-20 rounded-md border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap shadow-md",
              isDark
                ? "border-[#3c3c3c] bg-[#1c1c1c] text-[#efefef]"
                : "border-slate-200 bg-white text-slate-900",
            )}
          >
            <span>{formatCompactNumber(points[hoveredIndex].value, isCurrency)}</span>
            <span className="ml-1 font-normal opacity-65">{points[hoveredIndex].bucket}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const PERIOD_CAPTION: Record<DashboardPeriod, string> = {
  today: "Today",
  month: "This month",
  year: "This year",
};

export function ClientDashboardView({
  searchQuery,
  isDark,
  onNavigate,
  onShowToast,
}: {
  searchQuery: string;
  isDark: boolean;
  onNavigate: (view: ClientViewKey) => void;
  onShowToast: (message: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [smsPeriod, setSmsPeriod] = useState<ClientSmsPeriod>("year");
  const [spentPeriod, setSpentPeriod] = useState<DashboardPeriod>("year");
  const [creditsPeriod, setCreditsPeriod] = useState<DashboardPeriod>("year");
  const [weeklyMetric, setWeeklyMetric] = useState<"messages" | "credits" | "amount">("messages");
  const [hoveredWeeklyIndex, setHoveredWeeklyIndex] = useState<number | null>(null);
  const [quickStatsCarrier, setQuickStatsCarrier] = useState<"all" | "ntc" | "ncell">("all");
  const [quickStatsPeriod, setQuickStatsPeriod] = useState<"month" | "year">("month");

  const smsSnapshot = CLIENT_SMS_SENT_BY_PERIOD[smsPeriod];
  const spentSnapshot = CLIENT_AMOUNT_SPENT_BY_PERIOD[spentPeriod];
  const creditsSnapshot = CLIENT_CREDITS_USED_BY_PERIOD[creditsPeriod];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSenderIds = CLIENT_SENDER_IDS.filter(
    (sender) =>
      !normalizedQuery ||
      sender.senderId.toLowerCase().includes(normalizedQuery) ||
      sender.type.toLowerCase().includes(normalizedQuery) ||
      sender.status.toLowerCase().includes(normalizedQuery),
  );

  const weeklyMax = Math.max(
    ...CLIENT_WEEKLY_ANALYSIS.map((bucket) =>
      weeklyMetric === "messages"
        ? bucket.ntc + bucket.ncell + bucket.other
        : weeklyMetric === "credits"
          ? bucket.credits
          : bucket.amount,
    ),
    1,
  );

  const carrierFactor = quickStatsCarrier === "all" ? 1 : quickStatsCarrier === "ntc" ? 0.64 : 0.36;
  const quickStatsRaw = CLIENT_QUICK_STATS_BY_PERIOD[quickStatsPeriod];
  const quickStatsMessages = Math.round(quickStatsRaw.messagesSent * carrierFactor);
  const quickStatsCredits = Math.round(quickStatsRaw.creditsUsed * carrierFactor);
  const quickStatsAmount = Math.round(quickStatsRaw.amountSpent * carrierFactor);

  const neutralCardClass = cn(
    "rounded-xl border transition-colors",
    isDark
      ? "border-white/10 bg-[#191919] text-[#efefef]"
      : "border-slate-200/90 bg-white text-slate-900",
  );

  return (
    <div className="space-y-2.5">
      {/* Row 1: 4 Colored Client KPI Cards */}
      <div className="grid grid-cols-1 gap-2.5 @[640px]:grid-cols-2 @[1280px]:grid-cols-4">
        {/* 1. Available Credits (Inverted Blue Card) */}
        <motion.section
          variants={CARD_VARIANTS}
          whileHover={
            shouldReduceMotion
              ? undefined
              : { y: -3, transition: { duration: 0.25, ease: EASE_OUT } }
          }
          aria-label="Available Credits"
          className={cn(
            "flex min-w-0 flex-col rounded-xl border p-3.5 text-white shadow-sm",
            isDark
              ? "border-[#4a94ec]/30 bg-linear-to-br from-[#4a94ec] via-[#4a94ec]/90 to-[#4a94ec]/70"
              : "border-primary/30 bg-primary-gradient",
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/25">
              <Wallet className="size-3.5" aria-hidden="true" />
            </span>
            <h3 className="truncate text-[13px] font-medium">Available Credits</h3>
          </div>

          <p className="mt-3 text-2xl leading-none font-bold tracking-tight @[640px]:text-[26px]">
            <AnimatedCompactValue value={CLIENT_WALLET_SUMMARY.availableCredits} />
          </p>
          <p className="mt-1.5 text-[11px] text-white/85">Credits available to send</p>

          <button
            type="button"
            onClick={() => onShowToast("Top up via eSewa, Khalti, or Fonepay in the live portal")}
            className="mt-auto pt-3 text-left"
          >
            <span className="flex items-baseline justify-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1.5 transition-colors hover:bg-white/22">
              <span className="text-xs font-semibold tabular-nums @[640px]:text-[13px]">
                {CLIENT_WALLET_SUMMARY.formattedBalance}
              </span>
              <span className="text-[10.5px] text-white/85">wallet balance</span>
            </span>
          </button>
        </motion.section>

        {/* 2. SMS Sent (Soft Violet Card) */}
        <motion.section
          variants={CARD_VARIANTS}
          whileHover={
            shouldReduceMotion
              ? undefined
              : { y: -3, transition: { duration: 0.25, ease: EASE_OUT } }
          }
          aria-label="SMS Sent"
          className={cn(
            "flex min-w-0 flex-col rounded-xl border p-3.5",
            isDark
              ? "border-violet-400/20 bg-linear-to-br from-violet-950/50 via-violet-950/25 to-fuchsia-950/15 text-violet-50"
              : "border-violet-200/80 bg-linear-to-br from-violet-50 via-violet-50/65 to-fuchsia-50/50 text-violet-950",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full ring-1",
                  isDark
                    ? "bg-violet-500/20 text-violet-300 ring-violet-400/25"
                    : "bg-violet-100 text-violet-600 ring-violet-200/80",
                )}
              >
                <Send className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="truncate text-[13px] font-medium">SMS Sent</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("send-sms")}
              aria-label="Open Send SMS composer"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark
                  ? "bg-violet-500/20 text-violet-200 hover:bg-violet-500/35"
                  : "bg-violet-100/90 text-violet-700 hover:bg-violet-200/90",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="text-2xl leading-none font-bold tracking-tight">
              <AnimatedCompactValue value={smsSnapshot.total} />
            </p>
            <MiniSparkBars
              points={smsSnapshot.sparkline}
              isDark={isDark}
              barClassName={isDark ? "bg-violet-400/55" : "bg-violet-400/65"}
              activeBarClassName={isDark ? "bg-violet-300" : "bg-violet-600"}
            />
          </div>

          <p
            className={cn(
              "mt-2 text-[11px] font-medium tabular-nums",
              isDark ? "text-violet-200/80" : "text-slate-600",
            )}
          >
            NTC: {formatFullNumber(smsSnapshot.ntc)}{" "}
            <span className="ml-2">NCELL: {formatFullNumber(smsSnapshot.ncell)}</span>
          </p>

          <div className="mt-auto pt-3">
            <SlidingSegmentGroup<ClientSmsPeriod>
              groupId="client-sms-sent-period"
              ariaLabel="SMS Sent period"
              value={smsPeriod}
              onChange={setSmsPeriod}
              trackClassName={cn(
                "grid w-full grid-cols-4",
                isDark ? "bg-violet-500/15" : "bg-violet-100/80",
              )}
              activePillClassName={isDark ? "bg-violet-500/35 shadow-xs" : "bg-white shadow-xs"}
              activeTextClassName={isDark ? "text-white" : "text-violet-950"}
              idleTextClassName={
                isDark
                  ? "text-violet-200/80 hover:text-white"
                  : "text-violet-800/80 hover:text-violet-950"
              }
              buttonClassName="w-full justify-center px-1 py-1 text-center text-[10px]"
              options={[
                { value: "today", label: "Today" },
                { value: "month", label: "This Month" },
                { value: "year", label: "This Year" },
                { value: "overall", label: "Overall" },
              ]}
            />
          </div>
        </motion.section>

        {/* 3. Amount Spent (Soft Emerald Card) */}
        <motion.section
          variants={CARD_VARIANTS}
          whileHover={
            shouldReduceMotion
              ? undefined
              : { y: -3, transition: { duration: 0.25, ease: EASE_OUT } }
          }
          aria-label="Amount Spent"
          className={cn(
            "flex min-w-0 flex-col rounded-xl border p-3.5",
            isDark
              ? "border-emerald-400/20 bg-linear-to-br from-emerald-950/50 via-emerald-950/25 to-teal-950/15 text-emerald-50"
              : "border-emerald-200/80 bg-linear-to-br from-emerald-50 via-emerald-50/65 to-teal-50/50 text-emerald-950",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full ring-1",
                  isDark
                    ? "bg-emerald-500/20 text-emerald-300 ring-emerald-400/25"
                    : "bg-emerald-100 text-emerald-600 ring-emerald-200/80",
                )}
              >
                <Banknote className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="truncate text-[13px] font-medium">Amount Spent</h3>
            </div>
            <button
              type="button"
              onClick={() => onShowToast("Detailed transaction ledger is available in Billings")}
              aria-label="View amount spent details"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark
                  ? "bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/35"
                  : "bg-emerald-100/90 text-emerald-700 hover:bg-emerald-200/90",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="text-2xl leading-none font-bold tracking-tight">
              <AnimatedCompactValue value={spentSnapshot.value} isCurrency />
            </p>
            <MiniSparkBars
              points={spentSnapshot.sparkline}
              isCurrency
              isDark={isDark}
              barClassName={isDark ? "bg-emerald-400/55" : "bg-emerald-400/70"}
              activeBarClassName={isDark ? "bg-emerald-300" : "bg-emerald-600"}
            />
          </div>

          <p
            className={cn(
              "mt-2 text-[11px] font-medium",
              isDark ? "text-emerald-200/80" : "text-slate-600",
            )}
          >
            {PERIOD_CAPTION[spentPeriod]}
          </p>

          <div className="mt-auto pt-3">
            <SlidingSegmentGroup<DashboardPeriod | "custom">
              groupId="client-amount-spent-period"
              ariaLabel="Amount Spent period"
              value={spentPeriod}
              onChange={(nextValue) => {
                if (nextValue === "custom") {
                  onShowToast(
                    "Custom date ranges up to 366 days are available in the live portal.",
                  );
                  return;
                }
                setSpentPeriod(nextValue);
              }}
              trackClassName={cn(
                "grid w-full grid-cols-4",
                isDark ? "bg-emerald-500/15" : "bg-emerald-100/80",
              )}
              activePillClassName={isDark ? "bg-emerald-500/35 shadow-xs" : "bg-white shadow-xs"}
              activeTextClassName={isDark ? "text-white" : "text-emerald-950"}
              idleTextClassName={
                isDark
                  ? "text-emerald-200/80 hover:text-white"
                  : "text-emerald-800/80 hover:text-emerald-950"
              }
              buttonClassName="w-full justify-center px-1 py-1 text-center text-[10px]"
              options={[
                { value: "today", label: "Today" },
                { value: "month", label: "This Month" },
                { value: "year", label: "This Year" },
                { value: "custom", label: "Custom" },
              ]}
            />
          </div>
        </motion.section>

        {/* 4. Credits Used (Soft Amber Card) */}
        <motion.section
          variants={CARD_VARIANTS}
          whileHover={
            shouldReduceMotion
              ? undefined
              : { y: -3, transition: { duration: 0.25, ease: EASE_OUT } }
          }
          aria-label="Credits Used"
          className={cn(
            "flex min-w-0 flex-col rounded-xl border p-3.5",
            isDark
              ? "border-amber-400/20 bg-linear-to-br from-amber-950/50 via-amber-950/25 to-orange-950/15 text-amber-50"
              : "border-amber-200/80 bg-linear-to-br from-amber-50 via-amber-50/65 to-orange-50/45 text-amber-950",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full ring-1",
                  isDark
                    ? "bg-amber-500/20 text-amber-300 ring-amber-400/25"
                    : "bg-amber-100 text-amber-600 ring-amber-200/80",
                )}
              >
                <MessageSquareText className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="truncate text-[13px] font-medium">Credits Used</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("send-sms")}
              aria-label="View credits usage details"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark
                  ? "bg-amber-500/20 text-amber-200 hover:bg-amber-500/35"
                  : "bg-amber-100/90 text-amber-700 hover:bg-amber-200/90",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="text-2xl leading-none font-bold tracking-tight">
              <AnimatedCompactValue value={creditsSnapshot.value} />
            </p>
            <MiniSparkBars
              points={creditsSnapshot.sparkline}
              isDark={isDark}
              barClassName={isDark ? "bg-amber-400/55" : "bg-amber-400/70"}
              activeBarClassName={isDark ? "bg-amber-300" : "bg-amber-600"}
            />
          </div>

          <p
            className={cn(
              "mt-2 text-[11px] font-medium",
              isDark ? "text-amber-200/80" : "text-slate-600",
            )}
          >
            {PERIOD_CAPTION[creditsPeriod]}
          </p>

          <div className="mt-auto pt-3">
            <SlidingSegmentGroup<DashboardPeriod | "custom">
              groupId="client-credits-used-period"
              ariaLabel="Credits Used period"
              value={creditsPeriod}
              onChange={(nextValue) => {
                if (nextValue === "custom") {
                  onShowToast(
                    "Custom date ranges up to 366 days are available in the live portal.",
                  );
                  return;
                }
                setCreditsPeriod(nextValue);
              }}
              trackClassName={cn(
                "grid w-full grid-cols-4",
                isDark ? "bg-amber-500/15" : "bg-amber-100/80",
              )}
              activePillClassName={isDark ? "bg-amber-500/35 shadow-xs" : "bg-white shadow-xs"}
              activeTextClassName={isDark ? "text-white" : "text-amber-950"}
              idleTextClassName={
                isDark
                  ? "text-amber-200/80 hover:text-white"
                  : "text-amber-800/80 hover:text-amber-950"
              }
              buttonClassName="w-full justify-center px-1 py-1 text-center text-[10px]"
              options={[
                { value: "today", label: "Today" },
                { value: "month", label: "This Month" },
                { value: "year", label: "This Year" },
                { value: "custom", label: "Custom" },
              ]}
            />
          </div>
        </motion.section>
      </div>

      {/* Row 2: 4 Account Summary Tiles (SMS Rate, Contacts, Invoices, Total Users) */}
      <div className="grid grid-cols-1 gap-2.5 @[640px]:grid-cols-2 @[1280px]:grid-cols-4">
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="SMS Rate"
          className={cn(neutralCardClass, "p-3.5")}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6.5 place-items-center rounded-full",
                  isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
                )}
              >
                <Percent className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-[12.5px] font-medium">SMS Rate</h3>
            </div>
            <button
              type="button"
              onClick={() => onShowToast("Volume tier rate: Rs 0.50 per SMS (excluding VAT)")}
              aria-label="SMS rate details"
              className={cn(
                "grid size-6.5 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-600",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2.5 text-xl font-bold tracking-tight">{CLIENT_ACCOUNT_STATS.smsRate}</p>
          <span
            className={cn(
              "mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium",
              isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-600",
            )}
          >
            Per SMS - exc VAT
          </span>
        </motion.section>

        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Contacts"
          className={cn(neutralCardClass, "p-3.5")}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6.5 place-items-center rounded-full",
                  isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
                )}
              >
                <Contact className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-[12.5px] font-medium">Contacts</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("contacts")}
              aria-label="Open Contacts directory"
              className={cn(
                "grid size-6.5 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-600",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            className={cn(
              "mt-2.5 grid grid-cols-2 divide-x text-center",
              isDark ? "divide-[#2d2d30]" : "divide-slate-200",
            )}
          >
            <button
              type="button"
              onClick={() => onNavigate("contacts")}
              className="pr-2 transition-opacity hover:opacity-80"
            >
              <p className="text-xl font-bold tabular-nums">
                {CLIENT_ACCOUNT_STATS.individualsCount}
              </p>
              <p
                className={cn(
                  "text-[11px] font-medium",
                  isDark ? "text-[#4a94ec]" : "text-primary",
                )}
              >
                Individuals
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contacts")}
              className="pl-2 transition-opacity hover:opacity-80"
            >
              <p className="text-xl font-bold tabular-nums">{CLIENT_ACCOUNT_STATS.groupsCount}</p>
              <p
                className={cn(
                  "text-[11px] font-medium",
                  isDark ? "text-[#4a94ec]" : "text-primary",
                )}
              >
                Groups
              </p>
            </button>
          </div>
        </motion.section>

        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Invoices"
          className={cn(neutralCardClass, "p-3.5")}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6.5 place-items-center rounded-full",
                  isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
                )}
              >
                <FileText className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-[12.5px] font-medium">Invoices</h3>
            </div>
            <button
              type="button"
              onClick={() => onShowToast("Invoice payment portal opens in Billings")}
              aria-label="View unpaid invoices"
              className={cn(
                "grid size-6.5 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-600",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2.5 text-xl font-bold tracking-tight tabular-nums">
            {CLIENT_ACCOUNT_STATS.formattedUnpaidInvoices}
          </p>
          <span
            className={cn(
              "mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium",
              isDark ? "bg-amber-500/20 text-amber-300" : "bg-amber-50 text-amber-700",
            )}
          >
            Payment due
          </span>
        </motion.section>

        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Total Users"
          className={cn(neutralCardClass, "p-3.5")}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6.5 place-items-center rounded-full",
                  isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
                )}
              >
                <Users className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-[12.5px] font-medium">Total Users</h3>
            </div>
            <button
              type="button"
              onClick={() => onShowToast("Invite and manage workspace team members under Users")}
              aria-label="Manage team users"
              className={cn(
                "grid size-6.5 place-items-center rounded-full transition-transform duration-200 hover:rotate-45",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-600",
              )}
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2.5 text-xl font-bold tabular-nums">{CLIENT_ACCOUNT_STATS.totalUsers}</p>
          <p className={cn("mt-1.5 text-[11px]", isDark ? "text-[#a1a1aa]" : "text-slate-600")}>
            Owner: <strong className="font-semibold">{CLIENT_ACCOUNT_STATS.ownersCount}</strong>
            <span className="ml-3">
              Members:{" "}
              <strong className="font-semibold">{CLIENT_ACCOUNT_STATS.membersCount}</strong>
            </span>
          </p>
        </motion.section>
      </div>

      {/* Row 3: Sender IDs, KYC Registered Under, Account Manager */}
      <div className="grid grid-cols-1 gap-2.5 @[1024px]:grid-cols-3">
        {/* Sender IDs */}
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Sender IDs"
          className={cn(neutralCardClass, "flex flex-col overflow-hidden")}
        >
          <div
            className={cn(
              "flex items-center justify-between border-b px-3.5 py-2.5",
              isDark ? "border-[#2d2d30]" : "border-slate-200/80",
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6.5 place-items-center rounded-full",
                  isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
                )}
              >
                <IdCard className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-[13px] font-semibold">Sender IDs</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("routes")}
              className={cn(
                "text-[11px] font-medium hover:underline",
                isDark ? "text-[#4a94ec]" : "text-primary",
              )}
            >
              View All
            </button>
          </div>

          <div className="flex flex-1 flex-col p-3.5">
            <ul className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
              {filteredSenderIds.map((sender) => (
                <li key={sender.id} className="flex items-center gap-2.5 py-2 first:pt-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-md text-xs font-semibold text-white",
                      sender.badgeColor,
                    )}
                  >
                    {sender.senderId.slice(0, 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">
                      <HighlightMatch text={sender.senderId} query={searchQuery} isDark={isDark} />
                    </p>
                    <p
                      className={cn("text-[10.5px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}
                    >
                      {sender.type}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      sender.status === "Active"
                        ? isDark
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-emerald-50 text-emerald-700"
                        : isDark
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-amber-50 text-amber-700",
                    )}
                  >
                    {sender.status}
                  </span>
                </li>
              ))}
            </ul>

            {filteredSenderIds.length === 0 ? (
              <p
                className={cn(
                  "py-4 text-center text-[11px]",
                  isDark ? "text-[#a1a1aa]" : "text-slate-500",
                )}
              >
                No sender IDs match your search.
              </p>
            ) : null}

            <button
              type="button"
              onClick={() => onShowToast("Sender ID request form opens in Routes")}
              className={cn(
                "mt-auto flex h-8 w-full items-center justify-center gap-1 rounded-md border text-[11px] font-medium transition-colors",
                isDark
                  ? "border-[#3c3c3c] text-[#4a94ec] hover:bg-[#2d2d30]"
                  : "text-primary hover:bg-primary/5 border-slate-200",
              )}
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Request New Sender ID
            </button>
          </div>
        </motion.section>

        {/* KYC Registered Under */}
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="KYC Registered Under"
          className={cn(neutralCardClass, "flex flex-col overflow-hidden")}
        >
          <div
            className={cn(
              "flex items-center gap-2 border-b px-3.5 py-2.5",
              isDark ? "border-[#2d2d30]" : "border-slate-200/80",
            )}
          >
            <span
              className={cn(
                "grid size-6.5 place-items-center rounded-full",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
              )}
            >
              <ShieldCheck className="size-3.5" aria-hidden="true" />
            </span>
            <h3 className="text-[13px] font-semibold">KYC Registered Under</h3>
          </div>

          <dl className="space-y-2 p-3.5 text-xs">
            {CLIENT_KYC_ROWS.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-3">
                <dt className={cn("shrink-0", isDark ? "text-[#a1a1aa]" : "text-slate-600")}>
                  {row.label}
                </dt>
                <dd className="truncate font-medium tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>
        </motion.section>

        {/* Account Manager */}
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Account Manager"
          className={cn(neutralCardClass, "flex flex-col overflow-hidden")}
        >
          <div
            className={cn(
              "flex items-center gap-2 border-b px-3.5 py-2.5",
              isDark ? "border-[#2d2d30]" : "border-slate-200/80",
            )}
          >
            <span
              className={cn(
                "grid size-6.5 place-items-center rounded-full",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
              )}
            >
              <UserCog className="size-3.5" aria-hidden="true" />
            </span>
            <h3 className="text-[13px] font-semibold">Account Manager</h3>
          </div>

          <div className="flex flex-1 flex-col p-3.5">
            <dl className="space-y-2.5 text-xs">
              <div className="flex items-baseline justify-between gap-3">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Name</dt>
                <dd className="font-medium">{CLIENT_ACCOUNT_MANAGER.name}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Phone Number</dt>
                <dd className="font-medium tabular-nums">{CLIENT_ACCOUNT_MANAGER.phone}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Email</dt>
                <dd className="truncate font-medium">{CLIENT_ACCOUNT_MANAGER.email}</dd>
              </div>
            </dl>

            <div
              className={cn(
                "mt-auto flex items-center justify-between gap-2 rounded-lg border p-2.5 pt-2.5",
                isDark
                  ? "border-[#4a94ec]/30 bg-[#4a94ec]/10 text-[#cccccc]"
                  : "border-primary/25 bg-primary/5 text-slate-700",
              )}
            >
              <p className="text-[11px] leading-snug">Need help? Get help from our experts</p>
              <button
                type="button"
                onClick={() => onShowToast(`Assigned manager: ${CLIENT_ACCOUNT_MANAGER.email}`)}
                className="bg-primary-gradient hover:bg-primary-gradient-hover shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium text-white transition-colors"
              >
                Get Help
              </button>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Row 4: Weekly Analysis + Quick Stats (8 cols) & Usage Breakdown (4 cols) */}
      <div className="grid grid-cols-1 gap-2.5 @[1024px]:grid-cols-12">
        <motion.div
          variants={CARD_VARIANTS}
          className={cn(
            neutralCardClass,
            "grid @[1024px]:col-span-8 @[1024px]:grid-cols-5 @[1024px]:divide-x",
            isDark ? "@[1024px]:divide-[#2d2d30]" : "@[1024px]:divide-slate-200/80",
          )}
        >
          {/* Weekly Analysis */}
          <section
            aria-label="Weekly Analysis"
            className="flex flex-col p-3.5 @[1024px]:col-span-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[13px] font-semibold">Weekly Analysis</h3>
              <SlidingSegmentGroup<"messages" | "credits" | "amount">
                groupId="client-weekly-metric"
                ariaLabel="Weekly analysis metric"
                value={weeklyMetric}
                onChange={setWeeklyMetric}
                trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
                activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
                activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
                idleTextClassName={
                  isDark
                    ? "text-[#a1a1aa] hover:text-[#efefef]"
                    : "text-slate-600 hover:text-slate-900"
                }
                options={[
                  { value: "messages", label: "Messages" },
                  { value: "credits", label: "SMS Credits" },
                  { value: "amount", label: "Amount (Rs.)" },
                ]}
              />
            </div>

            {weeklyMetric === "messages" ? (
              <div className="mt-2 flex items-center gap-3 text-[10.5px]">
                <span
                  className={cn(
                    "inline-flex items-center gap-1",
                    isDark ? "text-[#a1a1aa]" : "text-slate-500",
                  )}
                >
                  <span aria-hidden="true" className="size-2 rounded-full bg-[#339cff]" /> NTC
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1",
                    isDark ? "text-[#a1a1aa]" : "text-slate-500",
                  )}
                >
                  <span aria-hidden="true" className="size-2 rounded-full bg-[#a78bfa]" /> Ncell
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1",
                    isDark ? "text-[#a1a1aa]" : "text-slate-500",
                  )}
                >
                  <span aria-hidden="true" className="size-2 rounded-full bg-[#fb923c]" /> Other
                </span>
              </div>
            ) : null}

            <div
              className="relative mt-3 flex h-36 items-end gap-2 pt-4"
              onMouseLeave={() => setHoveredWeeklyIndex(null)}
            >
              {CLIENT_WEEKLY_ANALYSIS.map((bucket, index) => {
                const total =
                  weeklyMetric === "messages"
                    ? bucket.ntc + bucket.ncell + bucket.other
                    : weeklyMetric === "credits"
                      ? bucket.credits
                      : bucket.amount;
                const heightPct = Math.max(8, Math.round((total / weeklyMax) * 100));
                const isSelected = hoveredWeeklyIndex === index;

                return (
                  <button
                    key={`${weeklyMetric}-${bucket.day}`}
                    type="button"
                    aria-label={`${bucket.day}: ${total} ${weeklyMetric}`}
                    onMouseEnter={() => setHoveredWeeklyIndex(index)}
                    onFocus={() => setHoveredWeeklyIndex(index)}
                    onBlur={() => setHoveredWeeklyIndex(null)}
                    className="focus-visible:outline-primary flex h-full flex-1 flex-col items-center justify-end gap-1 focus-visible:outline-2"
                  >
                    <motion.div
                      initial={shouldReduceMotion ? false : { scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        duration: 0.45,
                        ease: EASE_OUT,
                        delay: shouldReduceMotion ? 0 : 0.06 + index * 0.04,
                      }}
                      style={{ height: `${heightPct}%` }}
                      className={cn(
                        "flex w-full max-w-5 origin-bottom flex-col overflow-hidden rounded-t-sm transition-opacity",
                        hoveredWeeklyIndex !== null && !isSelected && "opacity-65",
                      )}
                    >
                      {weeklyMetric === "messages" ? (
                        <>
                          <div
                            style={{ height: `${(bucket.other / total) * 100}%` }}
                            className="w-full bg-[#fb923c]"
                          />
                          <div
                            style={{ height: `${(bucket.ncell / total) * 100}%` }}
                            className="w-full bg-[#a78bfa]"
                          />
                          <div
                            style={{ height: `${(bucket.ntc / total) * 100}%` }}
                            className="w-full bg-[#339cff]"
                          />
                        </>
                      ) : (
                        <div
                          className={cn(
                            "h-full w-full",
                            weeklyMetric === "credits" ? "bg-amber-400" : "bg-emerald-400",
                          )}
                        />
                      )}
                    </motion.div>
                    <span
                      className={cn("text-[10px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}
                    >
                      {bucket.day}
                    </span>
                  </button>
                );
              })}

              <AnimatePresence>
                {hoveredWeeklyIndex !== null && CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex] ? (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 2, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className={cn(
                      "pointer-events-none absolute top-0 right-1 z-20 rounded-lg border px-2.5 py-1.5 text-[10.5px] shadow-md",
                      isDark
                        ? "border-[#3c3c3c] bg-[#1c1c1c] text-[#efefef]"
                        : "border-slate-200 bg-white text-slate-900",
                    )}
                  >
                    <p className="font-semibold">
                      {CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex].day}
                    </p>
                    <p className="tabular-nums">
                      {weeklyMetric === "messages"
                        ? `${CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex].ntc + CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex].ncell + CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex].other} messages`
                        : weeklyMetric === "credits"
                          ? `${CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex].credits} credits`
                          : `Rs. ${CLIENT_WEEKLY_ANALYSIS[hoveredWeeklyIndex].amount}`}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </section>

          {/* Quick Stats */}
          <section aria-label="Quick Stats" className="flex flex-col p-3.5 @[1024px]:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <h3 className="text-[13px] font-semibold">Quick Stats</h3>
              <div className="flex items-center gap-1">
                <SlidingSegmentGroup<"all" | "ntc" | "ncell">
                  groupId="client-quick-carrier"
                  ariaLabel="Quick stats carrier filter"
                  value={quickStatsCarrier}
                  onChange={setQuickStatsCarrier}
                  trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
                  activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
                  activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
                  idleTextClassName={isDark ? "text-[#a1a1aa]" : "text-slate-600"}
                  options={[
                    { value: "all", label: "All" },
                    { value: "ntc", label: "NTC" },
                    { value: "ncell", label: "Ncell" },
                  ]}
                />
                <button
                  type="button"
                  onClick={() =>
                    setQuickStatsPeriod((prev) => (prev === "month" ? "year" : "month"))
                  }
                  className={cn(
                    "rounded-md border px-2 py-1 text-[10px] font-medium transition-colors",
                    isDark
                      ? "border-[#3c3c3c] bg-[#2d2d30] text-[#cccccc] hover:bg-[#3c3c3c]"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                  )}
                >
                  {quickStatsPeriod === "month" ? "This Month" : "This Year"}
                </button>
              </div>
            </div>

            <dl className="mt-3 flex flex-1 flex-col justify-between gap-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Messages Sent</dt>
                <dd className="font-semibold tabular-nums">
                  {formatCompactNumber(quickStatsMessages)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>SMS Credits Used</dt>
                <dd className="font-semibold tabular-nums">
                  {formatCompactNumber(quickStatsCredits)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Amount Spent</dt>
                <dd className="font-semibold tabular-nums">
                  {formatCompactNumber(quickStatsAmount, true)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>
                  Avg cost per Credit
                </dt>
                <dd className="font-semibold tabular-nums">{quickStatsRaw.avgCostPerCredit}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Send Success</dt>
                <dd className="font-semibold text-emerald-600 tabular-nums">
                  {quickStatsRaw.sendSuccessRate}
                </dd>
              </div>
            </dl>
          </section>
        </motion.div>

        {/* Usage Breakdown */}
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Usage Breakdown"
          className={cn(neutralCardClass, "flex flex-col p-3.5 @[1024px]:col-span-4")}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full",
                isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-100 text-slate-700",
              )}
            >
              <Presentation className="size-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-[13px] font-semibold">Usage Breakdown</h3>
              <p className={cn("text-[10.5px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
                By message length
              </p>
            </div>
          </div>

          <div
            className={cn(
              "mt-3.5 flex h-3.5 w-full gap-0.5 overflow-hidden rounded-full p-0.5",
              isDark ? "bg-[#2d2d30]" : "bg-slate-100",
            )}
            role="img"
            aria-label="Message segment distribution"
          >
            {CLIENT_USAGE_BREAKDOWN.map((segment, index) => (
              <motion.span
                key={segment.label}
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.55,
                  ease: EASE_OUT,
                  delay: shouldReduceMotion ? 0 : 0.12 + index * 0.08,
                }}
                style={{ width: `${segment.percent}%`, backgroundColor: segment.color }}
                className="h-full origin-left first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>

          <dl className="mt-3.5 space-y-2 text-xs">
            {CLIENT_USAGE_BREAKDOWN.map((segment) => (
              <div
                key={segment.label}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-2.5"
              >
                <dt
                  className={cn(
                    "flex min-w-0 items-center gap-2",
                    isDark ? "text-[#cccccc]" : "text-slate-600",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: segment.color }}
                  />
                  <span className="truncate">{segment.label}</span>
                </dt>
                <dd className="font-semibold tabular-nums">{segment.percent}%</dd>
                <dd
                  className={cn(
                    "min-w-10 text-right text-[11px] tabular-nums",
                    isDark ? "text-[#a1a1aa]" : "text-slate-500",
                  )}
                >
                  {formatCompactNumber(segment.messages)}
                </dd>
              </div>
            ))}
          </dl>
        </motion.section>
      </div>
    </div>
  );
}
