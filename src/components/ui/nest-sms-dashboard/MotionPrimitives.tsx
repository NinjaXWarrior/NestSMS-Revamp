"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { formatCompactNumber, type StatusTone } from "./data";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const DASHBOARD_STAGGER_VARIANTS: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: 8,
    transition: { duration: 0.16, ease: "easeIn" },
  },
};

export const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export const ROW_VARIANTS: Variants = {
  hidden: { opacity: 0, x: 10 },
  show: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: EASE_OUT, delay: 0.08 + index * 0.035 },
  }),
};

export function AnimatedCompactValue({
  value,
  isCurrency = false,
  duration = 0.85,
  className,
}: {
  value: number;
  isCurrency?: boolean;
  duration?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);
  const currentValueRef = useRef(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      currentValueRef.current = value;
      return;
    }

    const controls = animate(currentValueRef.current, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        currentValueRef.current = latest;
        setDisplayValue(latest);
      },
    });

    return () => controls.stop();
  }, [value, duration, shouldReduceMotion]);

  const renderedValue = shouldReduceMotion ? value : displayValue;

  return (
    <span className={cn("tabular-nums", className)}>
      {formatCompactNumber(renderedValue, isCurrency)}
    </span>
  );
}

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  disabled?: boolean;
}

export function SlidingSegmentGroup<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  groupId,
  trackClassName,
  activePillClassName,
  activeTextClassName,
  idleTextClassName,
  buttonClassName,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (nextValue: T) => void;
  ariaLabel: string;
  groupId?: string;
  trackClassName?: string;
  activePillClassName?: string;
  activeTextClassName?: string;
  idleTextClassName?: string;
  buttonClassName?: string;
}) {
  const fallbackId = useId();
  const pillLayoutId = `nest-segment-${groupId ?? fallbackId}`;

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        // isolate: the sliding pill sits behind every label, not just its own, while it moves.
        "relative isolate inline-flex items-center gap-0.5 rounded-md p-0.5",
        trackClassName,
      )}
    >
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            disabled={option.disabled}
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              "focus-visible:outline-primary relative rounded px-2 py-1 text-[10px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-40",
              isSelected ? activeTextClassName : idleTextClassName,
              buttonClassName,
            )}
          >
            {isSelected ? (
              <motion.span
                layoutId={pillLayoutId}
                aria-hidden="true"
                transition={{ type: "spring", bounce: 0, duration: 0.36 }}
                className={cn("absolute inset-0 -z-10 rounded", activePillClassName)}
              />
            ) : null}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

const STATUS_DOT_COLOR: Record<StatusTone, string> = {
  good: "bg-emerald-500",
  warning: "bg-amber-500",
  bad: "bg-rose-500",
  muted: "bg-slate-400",
};

const STATUS_LABEL_COLOR: Record<StatusTone, string> = {
  good: "text-emerald-600",
  warning: "text-amber-600",
  bad: "text-rose-600",
  muted: "text-slate-500",
};

const DARK_STATUS_LABEL_COLOR: Record<StatusTone, string> = {
  good: "text-emerald-400",
  warning: "text-amber-400",
  bad: "text-rose-400",
  muted: "text-slate-400",
};

export function StatusDot({
  tone,
  colorLabel = false,
  isDark = false,
  className,
  children,
}: {
  tone: StatusTone;
  colorLabel?: boolean;
  isDark?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const labelColor = isDark ? DARK_STATUS_LABEL_COLOR[tone] : STATUS_LABEL_COLOR[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5", colorLabel && labelColor, className)}>
      <span
        aria-hidden="true"
        className={cn("inline-block size-1.5 shrink-0 rounded-full", STATUS_DOT_COLOR[tone])}
      />
      {children}
    </span>
  );
}

export function HighlightMatch({
  text,
  query,
  isDark = false,
}: {
  text: string;
  query: string;
  isDark?: boolean;
}) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return <>{text}</>;
  const matchIndex = text.toLowerCase().indexOf(normalized);
  if (matchIndex < 0) return <>{text}</>;

  return (
    <>
      {text.slice(0, matchIndex)}
      <mark
        className={cn(
          "rounded px-0.5",
          isDark ? "bg-[#4a94ec]/30 text-blue-100" : "bg-primary/15 text-slate-950",
        )}
      >
        {text.slice(matchIndex, matchIndex + normalized.length)}
      </mark>
      {text.slice(matchIndex + normalized.length)}
    </>
  );
}
