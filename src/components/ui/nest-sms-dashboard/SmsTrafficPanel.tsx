"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ALL_CLIENTS_MULTIPLIER,
  formatCompactNumber,
  formatFullNumber,
  TRAFFIC_BY_PERIOD,
  type ClientScope,
  type DashboardPeriod,
  type TrafficCarrier,
  type TrafficMetric,
} from "./data";
import { CARD_VARIANTS, EASE_OUT, SlidingSegmentGroup } from "./MotionPrimitives";

export function SmsTrafficPanel({
  scope,
  isDark,
  onShowToast,
}: {
  scope: ClientScope;
  isDark: boolean;
  onShowToast?: (message: string) => void;
}) {
  const [metric, setMetric] = useState<TrafficMetric>("credits");
  const [carrier, setCarrier] = useState<TrafficCarrier>("all");
  const [period, setPeriod] = useState<DashboardPeriod>("month");
  const [activeBucketIndex, setActiveBucketIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawBuckets = TRAFFIC_BY_PERIOD[period];
  const scopeFactor = scope === "all" ? ALL_CLIENTS_MULTIPLIER : 1;
  const metricFactor = metric === "messages" ? 0.62 : 1;
  const isRevenueMode = metric === "revenue";

  const buckets = rawBuckets.map((entry) => {
    if (isRevenueMode) {
      const revenue = Math.round(entry.revenue * scopeFactor);
      return {
        bucket: entry.bucket,
        ntc: 0,
        ncell: 0,
        other: 0,
        revenue,
        total: revenue,
      };
    }

    const ntc =
      carrier === "all" || carrier === "ntc"
        ? Math.round(entry.ntc * scopeFactor * metricFactor)
        : 0;
    const ncell =
      carrier === "all" || carrier === "ncell"
        ? Math.round(entry.ncell * scopeFactor * metricFactor)
        : 0;
    const other =
      carrier === "all" || carrier === "other"
        ? Math.round(entry.other * scopeFactor * metricFactor)
        : 0;

    return {
      bucket: entry.bucket,
      ntc,
      ncell,
      other,
      revenue: 0,
      total: ntc + ncell + other,
    };
  });

  const maxBucketTotal = Math.max(...buckets.map((bucket) => bucket.total), 1);
  const niceStep = Math.pow(10, Math.floor(Math.log10(maxBucketTotal))) * 0.5;
  const chartCeiling = Math.max(Math.ceil(maxBucketTotal / niceStep) * niceStep, 100);
  const yAxisTicks = [
    chartCeiling,
    chartCeiling * 0.75,
    chartCeiling * 0.5,
    chartCeiling * 0.25,
    0,
  ];

  const legendItems = isRevenueMode
    ? [{ key: "revenue", label: "Invoice revenue", colorClass: "bg-emerald-400" }]
    : [
        { key: "ntc", label: "NTC", colorClass: "bg-[#339cff]" },
        { key: "ncell", label: "Ncell", colorClass: "bg-[#a78bfa]" },
        { key: "other", label: "Other routes", colorClass: "bg-[#ddd6fe]" },
      ].filter((item) => carrier === "all" || carrier === item.key);

  const activeBucket = activeBucketIndex !== null ? buckets[activeBucketIndex] : null;

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="SMS Traffic"
      className={cn(
        "flex min-w-0 flex-col rounded-xl border p-3.5",
        isDark
          ? "border-white/10 bg-[#191919] text-[#efefef]"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <BarChart3 className="size-3.5" aria-hidden="true" />
          </span>
          <h3 className="text-[13px] font-semibold">SMS Traffic</h3>
        </div>

        <SlidingSegmentGroup<TrafficCarrier>
          groupId="traffic-carrier"
          ariaLabel="Filter traffic by carrier"
          value={isRevenueMode ? "all" : carrier}
          onChange={setCarrier}
          trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
          activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
          activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
          idleTextClassName={
            isDark ? "text-[#a1a1aa] hover:text-[#efefef]" : "text-slate-600 hover:text-slate-900"
          }
          options={[
            { value: "all", label: "All" },
            { value: "ntc", label: "NTC", disabled: isRevenueMode },
            { value: "ncell", label: "Ncell", disabled: isRevenueMode },
            { value: "other", label: "Other", disabled: isRevenueMode },
          ]}
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <SlidingSegmentGroup<TrafficMetric>
          groupId="traffic-measure"
          ariaLabel="Traffic measure"
          value={metric}
          onChange={(nextMetric) => {
            setMetric(nextMetric);
            if (nextMetric === "revenue") setCarrier("all");
          }}
          trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
          activePillClassName={
            isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-primary/10 ring-1 ring-primary/20"
          }
          activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
          idleTextClassName={
            isDark ? "text-[#a1a1aa] hover:text-[#efefef]" : "text-slate-600 hover:text-slate-900"
          }
          options={[
            { value: "messages", label: "Messages" },
            { value: "credits", label: "Credits" },
            { value: "revenue", label: "Revenue" },
          ]}
        />

        <SlidingSegmentGroup<DashboardPeriod | "custom">
          groupId="traffic-period"
          ariaLabel="Traffic period"
          value={period}
          onChange={(nextValue) => {
            if (nextValue === "custom") {
              onShowToast?.("Custom date ranges up to 366 days are available in the live portal.");
              return;
            }
            setPeriod(nextValue);
          }}
          trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
          activePillClassName={
            isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-primary/10 ring-1 ring-primary/20"
          }
          activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
          idleTextClassName={
            isDark ? "text-[#a1a1aa] hover:text-[#efefef]" : "text-slate-600 hover:text-slate-900"
          }
          options={[
            { value: "today", label: "Today" },
            { value: "month", label: "This Month" },
            { value: "year", label: "This Year" },
            { value: "custom", label: "Custom" },
          ]}
        />
      </div>

      <div className="relative mt-4 flex h-44 gap-2 pt-2">
        <div
          aria-hidden="true"
          className={cn(
            "flex h-[calc(100%-22px)] w-9 shrink-0 flex-col justify-between text-right text-[10px] tabular-nums",
            isDark ? "text-[#a1a1aa]" : "text-slate-400",
          )}
        >
          {yAxisTicks.map((tick) => (
            <span key={tick}>{formatCompactNumber(tick)}</span>
          ))}
        </div>

        <div
          className="relative flex flex-1 flex-col"
          onMouseLeave={() => setActiveBucketIndex(null)}
        >
          <div className="relative flex flex-1 items-end gap-1.5 @[640px]:gap-2.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col justify-between"
            >
              {yAxisTicks.map((tick) => (
                <div
                  key={tick}
                  className={cn(
                    "w-full border-b border-dashed",
                    isDark ? "border-[#2d2d30]" : "border-slate-200/80",
                  )}
                />
              ))}
            </div>

            {buckets.map((bucket, index) => {
              const totalHeightPct = Math.max(4, (bucket.total / chartCeiling) * 100);
              const ntcShare = bucket.total > 0 ? (bucket.ntc / bucket.total) * 100 : 0;
              const ncellShare = bucket.total > 0 ? (bucket.ncell / bucket.total) * 100 : 0;
              const otherShare = bucket.total > 0 ? (bucket.other / bucket.total) * 100 : 0;
              const isSelected = activeBucketIndex === index;

              return (
                <button
                  key={`${period}-${metric}-${bucket.bucket}`}
                  type="button"
                  aria-label={`${bucket.bucket}: ${formatFullNumber(bucket.total)} ${metric}`}
                  onMouseEnter={() => setActiveBucketIndex(index)}
                  onFocus={() => setActiveBucketIndex(index)}
                  onBlur={() => setActiveBucketIndex(null)}
                  className={cn(
                    "focus-visible:outline-primary group relative z-10 flex h-full flex-1 flex-col justify-end rounded-t-md px-0.5 transition-colors focus-visible:outline-2",
                    isSelected ? (isDark ? "bg-[#2d2d30]/70" : "bg-primary/10") : "bg-transparent",
                  )}
                >
                  <motion.div
                    initial={shouldReduceMotion ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.52,
                      ease: EASE_OUT,
                      delay: shouldReduceMotion ? 0 : 0.06 + index * 0.03,
                    }}
                    style={{ height: `${totalHeightPct}%` }}
                    className="mx-auto flex w-full max-w-4.5 origin-bottom flex-col overflow-hidden rounded-t-[3px]"
                  >
                    {isRevenueMode ? (
                      <div className="h-full w-full bg-emerald-400" />
                    ) : (
                      <>
                        {otherShare > 0 ? (
                          <div
                            style={{ height: `${otherShare}%` }}
                            className="w-full bg-[#ddd6fe]"
                          />
                        ) : null}
                        {ncellShare > 0 ? (
                          <div
                            style={{ height: `${ncellShare}%` }}
                            className="w-full bg-[#a78bfa]"
                          />
                        ) : null}
                        {ntcShare > 0 ? (
                          <div style={{ height: `${ntcShare}%` }} className="w-full bg-[#339cff]" />
                        ) : null}
                      </>
                    )}
                  </motion.div>
                </button>
              );
            })}
          </div>

          <div className="mt-1.5 flex gap-1.5 @[640px]:gap-2.5">
            {buckets.map((bucket, index) => (
              <span
                key={bucket.bucket}
                className={cn(
                  "flex-1 truncate text-center text-[9.5px] tabular-nums",
                  activeBucketIndex === index
                    ? isDark
                      ? "font-semibold text-[#4a94ec]"
                      : "text-primary font-semibold"
                    : isDark
                      ? "text-[#a1a1aa]"
                      : "text-slate-500",
                )}
              >
                {period === "year" && index % 2 === 1 ? "" : bucket.bucket}
              </span>
            ))}
          </div>

          <AnimatePresence>
            {activeBucket ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                className={cn(
                  "pointer-events-none absolute top-0 right-2 z-30 rounded-lg border px-2.5 py-2 text-[10.5px] shadow-lg",
                  isDark
                    ? "border-[#3c3c3c] bg-[#1c1c1c] text-[#efefef]"
                    : "border-slate-200 bg-white/95 text-slate-900",
                )}
              >
                <p className="font-semibold">{activeBucket.bucket}</p>
                {isRevenueMode ? (
                  <p className="mt-0.5 text-emerald-500">
                    Revenue: {formatCompactNumber(activeBucket.revenue, true)}
                  </p>
                ) : (
                  <div className="mt-1 space-y-0.5 tabular-nums">
                    {activeBucket.ntc > 0 ? (
                      <p className="flex items-center justify-between gap-3">
                        <span className="text-[#339cff]">NTC</span>
                        <span className="font-medium">{formatCompactNumber(activeBucket.ntc)}</span>
                      </p>
                    ) : null}
                    {activeBucket.ncell > 0 ? (
                      <p className="flex items-center justify-between gap-3">
                        <span className="text-[#8b5cf6]">Ncell</span>
                        <span className="font-medium">
                          {formatCompactNumber(activeBucket.ncell)}
                        </span>
                      </p>
                    ) : null}
                    {activeBucket.other > 0 ? (
                      <p className="flex items-center justify-between gap-3">
                        <span className="text-[#a1a1aa]">Other</span>
                        <span className="font-medium">
                          {formatCompactNumber(activeBucket.other)}
                        </span>
                      </p>
                    ) : null}
                  </div>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-4 text-[10.5px]">
        {legendItems.map((item) => (
          <span
            key={item.key}
            className={cn(
              "inline-flex items-center gap-1.5",
              isDark ? "text-[#a1a1aa]" : "text-slate-500",
            )}
          >
            <span aria-hidden="true" className={cn("size-2 rounded-full", item.colorClass)} />
            {item.label}
          </span>
        ))}
      </div>
    </motion.section>
  );
}
