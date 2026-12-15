"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Banknote,
  MessageSquare,
  Send,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ALL_CLIENTS_MULTIPLIER,
  formatCompactNumber,
  KPI_CARDS,
  RESELLER_WALLET_BALANCE,
  type ClientScope,
  type DashboardPeriod,
  type DashboardView,
  type KpiCardConfig,
  type KpiCardKey,
} from "./data";
import {
  AnimatedCompactValue,
  CARD_VARIANTS,
  EASE_OUT,
  SlidingSegmentGroup,
} from "./MotionPrimitives";

const KPI_ICONS: Record<KpiCardKey, LucideIcon> = {
  credits: MessageSquare,
  messages: Send,
  revenue: Banknote,
  average_revenue: TrendingUp,
};

interface CardAppearance {
  surface: string;
  iconBubble: string;
  actionButton: string;
  sparkBar: string;
  sparkBarActive: string;
  track: string;
  activePill: string;
  activeText: string;
  idleText: string;
  subText: string;
  deltaText: string;
}

function getCardAppearance(key: KpiCardKey, isDark: boolean): CardAppearance {
  if (key === "credits") {
    return {
      surface: isDark
        ? "border-[#4a94ec]/30 bg-linear-to-br from-[#4a94ec] via-[#4a94ec]/90 to-[#4a94ec]/70 text-white shadow-sm"
        : "border-primary/30 bg-primary-gradient text-white shadow-sm",
      iconBubble: "bg-white/20 text-white ring-1 ring-white/25",
      actionButton: "bg-white/18 text-white hover:bg-white/30",
      sparkBar: "bg-white/55",
      sparkBarActive: "bg-white",
      track: "bg-white/15",
      activePill: "bg-white/30 shadow-xs",
      activeText: "text-white",
      idleText: "text-white/85 hover:text-white",
      subText: "text-white/90",
      deltaText: "text-blue-100",
    };
  }

  if (key === "messages") {
    return isDark
      ? {
          surface:
            "border-violet-400/20 bg-linear-to-br from-violet-950/50 via-violet-950/25 to-fuchsia-950/15 text-violet-50",
          iconBubble: "bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/25",
          actionButton: "bg-violet-500/20 text-violet-200 hover:bg-violet-500/35",
          sparkBar: "bg-violet-400/55",
          sparkBarActive: "bg-violet-300",
          track: "bg-violet-500/15",
          activePill: "bg-violet-500/35 shadow-xs",
          activeText: "text-white",
          idleText: "text-violet-200/80 hover:text-white",
          subText: "text-violet-200/80",
          deltaText: "text-violet-300/80",
        }
      : {
          surface:
            "border-violet-200/80 bg-linear-to-br from-violet-50 via-violet-50/65 to-fuchsia-50/50 text-violet-950",
          iconBubble: "bg-violet-100 text-violet-600 ring-1 ring-violet-200/80",
          actionButton: "bg-violet-100/90 text-violet-700 hover:bg-violet-200/90",
          sparkBar: "bg-violet-400/65",
          sparkBarActive: "bg-violet-600",
          track: "bg-violet-100/80",
          activePill: "bg-white shadow-xs",
          activeText: "text-violet-950",
          idleText: "text-violet-800/80 hover:text-violet-950",
          subText: "text-slate-600",
          deltaText: "text-slate-500",
        };
  }

  if (key === "revenue") {
    return isDark
      ? {
          surface:
            "border-emerald-400/20 bg-linear-to-br from-emerald-950/50 via-emerald-950/25 to-teal-950/15 text-emerald-50",
          iconBubble: "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/25",
          actionButton: "bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/35",
          sparkBar: "bg-emerald-400/55",
          sparkBarActive: "bg-emerald-300",
          track: "bg-emerald-500/15",
          activePill: "bg-emerald-500/35 shadow-xs",
          activeText: "text-white",
          idleText: "text-emerald-200/80 hover:text-white",
          subText: "text-emerald-200/80",
          deltaText: "text-emerald-300/80",
        }
      : {
          surface:
            "border-emerald-200/80 bg-linear-to-br from-emerald-50 via-emerald-50/65 to-teal-50/50 text-emerald-950",
          iconBubble: "bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200/80",
          actionButton: "bg-emerald-100/90 text-emerald-700 hover:bg-emerald-200/90",
          sparkBar: "bg-emerald-400/70",
          sparkBarActive: "bg-emerald-600",
          track: "bg-emerald-100/80",
          activePill: "bg-white shadow-xs",
          activeText: "text-emerald-950",
          idleText: "text-emerald-800/80 hover:text-emerald-950",
          subText: "text-slate-600",
          deltaText: "text-slate-500",
        };
  }

  return isDark
    ? {
        surface:
          "border-amber-400/20 bg-linear-to-br from-amber-950/50 via-amber-950/25 to-orange-950/15 text-amber-50",
        iconBubble: "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/25",
        actionButton: "bg-amber-500/20 text-amber-200 hover:bg-amber-500/35",
        sparkBar: "bg-amber-400/55",
        sparkBarActive: "bg-amber-300",
        track: "bg-amber-500/15",
        activePill: "bg-amber-500/35 shadow-xs",
        activeText: "text-white",
        idleText: "text-amber-200/80 hover:text-white",
        subText: "text-amber-200/80",
        deltaText: "text-amber-300/80",
      }
    : {
        surface:
          "border-amber-200/80 bg-linear-to-br from-amber-50 via-amber-50/65 to-orange-50/45 text-amber-950",
        iconBubble: "bg-amber-100 text-amber-600 ring-1 ring-amber-200/80",
        actionButton: "bg-amber-100/90 text-amber-700 hover:bg-amber-200/90",
        sparkBar: "bg-amber-400/70",
        sparkBarActive: "bg-amber-600",
        track: "bg-amber-100/80",
        activePill: "bg-white shadow-xs",
        activeText: "text-amber-950",
        idleText: "text-amber-800/80 hover:text-amber-950",
        subText: "text-slate-600",
        deltaText: "text-slate-500",
      };
}

function MetricCardItem({
  card,
  scope,
  isDark,
  onNavigate,
  onShowToast,
}: {
  card: KpiCardConfig;
  scope: ClientScope;
  isDark: boolean;
  onNavigate: (view: DashboardView) => void;
  onShowToast: (message: string) => void;
}) {
  const [period, setPeriod] = useState<DashboardPeriod>("month");
  const [hoveredSparkIndex, setHoveredSparkIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const IconComponent = KPI_ICONS[card.key];
  const appearance = getCardAppearance(card.key, isDark);
  const snapshot = card.periods[period];
  const multiplier = scope === "all" && card.key !== "average_revenue" ? ALL_CLIENTS_MULTIPLIER : 1;
  const scaledValue = Math.round(snapshot.value * multiplier);
  const sparklineMax = Math.max(...snapshot.sparkline.map((point) => point.value * multiplier), 1);

  const handlePeriodSelection = (nextValue: string) => {
    if (nextValue === "custom") {
      onShowToast("Custom date ranges up to 366 days are available in the live portal.");
      return;
    }
    setPeriod(nextValue as DashboardPeriod);
  };

  return (
    <motion.section
      variants={CARD_VARIANTS}
      whileHover={
        shouldReduceMotion ? undefined : { y: -3, transition: { duration: 0.25, ease: EASE_OUT } }
      }
      aria-label={card.title}
      className={cn(
        "relative flex min-w-0 flex-col rounded-xl border p-3.5 transition-shadow duration-200",
        appearance.surface,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full",
              appearance.iconBubble,
            )}
          >
            <IconComponent className="size-3.5" aria-hidden="true" />
          </span>
          <h3 className="truncate text-[13px] font-medium tracking-tight">{card.title}</h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate(card.targetView)}
          aria-label={`Open details for ${card.title}`}
          className={cn(
            "focus-visible:outline-primary grid size-7 shrink-0 place-items-center rounded-full transition-transform duration-200 hover:rotate-45 focus-visible:outline-2",
            appearance.actionButton,
          )}
        >
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div className="shrink-0">
          {card.key === "credits" ? (
            <p className="mb-1 text-[11px] font-medium text-white/85">Credits used</p>
          ) : null}
          {/* One line always; the bars give up width instead, so the card never jumps as values change. */}
          <p className="text-[22px] leading-none font-bold tracking-tight whitespace-nowrap @[640px]:text-2xl">
            <AnimatedCompactValue value={scaledValue} isCurrency={card.isCurrency} />
          </p>
        </div>

        <div
          className="relative flex h-8 w-22 min-w-10 items-end gap-[3px]"
          aria-label={`${card.title} activity bars`}
          onMouseLeave={() => setHoveredSparkIndex(null)}
        >
          {snapshot.sparkline.map((point, index) => {
            const pointValue = Math.round(point.value * multiplier);
            const heightPercent = Math.max(16, Math.round((pointValue / sparklineMax) * 100));
            const isActive = hoveredSparkIndex === index;

            return (
              <button
                // Keyed by slot, not period, so bars stay mounted and resize instead of regrowing from zero.
                key={index}
                type="button"
                aria-label={`${point.bucket}: ${formatCompactNumber(pointValue, card.isCurrency)}`}
                onMouseEnter={() => setHoveredSparkIndex(index)}
                onFocus={() => setHoveredSparkIndex(index)}
                onBlur={() => setHoveredSparkIndex(null)}
                className="focus-visible:outline-primary flex h-full flex-1 items-end rounded-t-xs focus-visible:outline-1"
              >
                <motion.span
                  initial={shouldReduceMotion ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 0.48,
                    ease: EASE_OUT,
                    delay: shouldReduceMotion ? 0 : 0.1 + index * 0.035,
                  }}
                  style={{ height: `${heightPercent}%` }}
                  className={cn(
                    "w-full origin-bottom rounded-t-[2px] transition-[height,background-color] duration-500 ease-out motion-reduce:transition-none",
                    isActive ? appearance.sparkBarActive : appearance.sparkBar,
                  )}
                />
              </button>
            );
          })}

          <AnimatePresence>
            {hoveredSparkIndex !== null && snapshot.sparkline[hoveredSparkIndex] ? (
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
                <span>
                  {formatCompactNumber(
                    Math.round(snapshot.sparkline[hoveredSparkIndex].value * multiplier),
                    card.isCurrency,
                  )}
                </span>
                <span className="ml-1 font-normal opacity-65">
                  {snapshot.sparkline[hoveredSparkIndex].bucket}
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {card.key === "credits" ? (
        <>
          <p className="mt-2 truncate text-[11px] font-medium text-white/95 tabular-nums">
            Wallet balance: {RESELLER_WALLET_BALANCE.walletBalance}
          </p>
          <p className="mt-0.5 truncate text-[10.5px] text-white/85 tabular-nums">
            Credits balance: {RESELLER_WALLET_BALANCE.creditsBalance}
          </p>
        </>
      ) : (
        <>
          <p className={cn("mt-2.5 truncate text-[11px] font-medium", appearance.subText)}>
            {card.detailText(scaledValue, scope)}
          </p>
          <p className={cn("mt-0.5 flex items-center gap-1 text-[10.5px]", appearance.deltaText)}>
            <span
              className={cn(
                "font-semibold",
                card.isInverted
                  ? "text-emerald-200"
                  : isDark
                    ? "text-emerald-400"
                    : "text-emerald-600",
              )}
            >
              +{snapshot.changePercent.toFixed(1)}%
            </span>
            <span>vs previous period</span>
          </p>
        </>
      )}

      <div className="mt-auto pt-3">
        <SlidingSegmentGroup<DashboardPeriod | "custom">
          groupId={`kpi-period-${card.key}`}
          ariaLabel={`${card.title} period`}
          value={period}
          onChange={handlePeriodSelection}
          trackClassName={cn("grid w-full grid-cols-4", appearance.track)}
          activePillClassName={appearance.activePill}
          activeTextClassName={appearance.activeText}
          idleTextClassName={appearance.idleText}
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
  );
}

export function KpiCardsRow({
  scope,
  isDark,
  onNavigate,
  onShowToast,
}: {
  scope: ClientScope;
  isDark: boolean;
  onNavigate: (view: DashboardView) => void;
  onShowToast: (message: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-2.5 @[640px]:grid-cols-2 @[1280px]:grid-cols-4">
      {KPI_CARDS.map((card) => (
        <MetricCardItem
          key={card.key}
          card={card}
          scope={scope}
          isDark={isDark}
          onNavigate={onNavigate}
          onShowToast={onShowToast}
        />
      ))}
    </div>
  );
}
