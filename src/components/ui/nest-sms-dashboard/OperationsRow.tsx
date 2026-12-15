"use client";

import {
  Fingerprint,
  MessageSquare,
  ShieldCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { OPERATIONS_BY_SCOPE, type ClientScope, type DashboardView } from "./data";
import { AnimatedCompactValue, CARD_VARIANTS, EASE_OUT, StatusDot } from "./MotionPrimitives";

interface OperationCardDescriptor {
  id: string;
  title: string;
  icon: LucideIcon;
  value: number;
  isCurrency?: boolean;
  targetView?: DashboardView;
  details: React.ReactNode;
}

export function OperationsRow({
  scope,
  isDark,
  onNavigate,
}: {
  scope: ClientScope;
  isDark: boolean;
  onNavigate: (view: DashboardView) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const metrics = OPERATIONS_BY_SCOPE[scope];

  const cards: OperationCardDescriptor[] = [
    {
      id: "wallet-balance",
      title: "Customer Wallet Balance",
      icon: Wallet,
      value: metrics.walletBalance,
      isCurrency: true,
      targetView: "clients",
      details: (
        <>
          <p
            className={cn(
              "mt-1.5 text-[10.5px] leading-snug",
              isDark ? "text-[#a1a1aa]" : "text-slate-500",
            )}
          >
            Current balance · blocked excluded
          </p>
          <p
            className={cn(
              "mt-0.5 text-[10.5px] leading-snug",
              isDark ? "text-[#a1a1aa]" : "text-slate-500",
            )}
          >
            Shared billing wallets counted once
          </p>
        </>
      ),
    },
    {
      id: "clients-count",
      title: scope === "direct" ? "Direct Clients" : "Total Clients",
      icon: Users,
      value: metrics.clientsTotal,
      targetView: "clients",
      details: (
        <>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px]">
            <StatusDot tone="good" colorLabel isDark={isDark}>
              {metrics.clientsActive} active
            </StatusDot>
            <StatusDot tone="warning" colorLabel isDark={isDark}>
              {metrics.clientsInactive} inactive
            </StatusDot>
            <StatusDot tone="bad" colorLabel isDark={isDark}>
              {metrics.clientsBlocked} blocked
            </StatusDot>
          </div>
          <p className={cn("mt-0.5 text-[10.5px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
            {metrics.clientsAddedLast30Days} added in last 30 days
          </p>
        </>
      ),
    },
    {
      id: "pending-kyc",
      title: "Pending KYC",
      icon: ShieldCheck,
      value: metrics.pendingKycTotal,
      targetView: "clients",
      details: (
        <div className="mt-1.5 space-y-0.5 text-[10.5px]">
          <p className={isDark ? "text-[#cccccc]" : "text-slate-600"}>
            <StatusDot tone="warning" isDark={isDark}>
              {metrics.kycAwaitingReview} awaiting review
            </StatusDot>
          </p>
          <p className={isDark ? "text-[#a1a1aa]" : "text-slate-500"}>
            <StatusDot tone="warning" isDark={isDark}>
              {metrics.kycAwaitingCustomer} awaiting customer action
            </StatusDot>
          </p>
        </div>
      ),
    },
    {
      id: "pending-sender-ids",
      title: "Pending Sender IDs",
      icon: Fingerprint,
      value: metrics.pendingSenderIds,
      targetView: "routes",
      details: (
        <p className={cn("mt-1.5 text-[10.5px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
          <StatusDot tone="warning" isDark={isDark}>
            Awaiting approval
          </StatusDot>
        </p>
      ),
    },
    {
      id: "message-requests",
      title: "Message Requests",
      icon: MessageSquare,
      value: metrics.messageRequests,
      targetView: "live-messages",
      details: (
        <p className={cn("mt-1.5 text-[10.5px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
          <StatusDot tone="warning" isDark={isDark}>
            Awaiting review
          </StatusDot>
        </p>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-2 @[640px]:grid-cols-2 @[768px]:grid-cols-3 @[1280px]:grid-cols-5">
      {cards.map((card) => {
        const IconComponent = card.icon;
        return (
          <motion.section
            key={card.id}
            variants={CARD_VARIANTS}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -2, transition: { duration: 0.2, ease: EASE_OUT } }
            }
            aria-label={card.title}
            className={cn(
              "flex min-w-0 flex-col rounded-xl border p-2.5 transition-colors",
              isDark
                ? "border-white/10 bg-[#191919] text-[#efefef]"
                : "border-slate-200/90 bg-white text-slate-900",
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-6.5 shrink-0 items-center justify-center rounded-full",
                  isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
                )}
              >
                <IconComponent className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="truncate text-[11.5px] font-medium">{card.title}</h3>
            </div>

            <button
              type="button"
              onClick={() => card.targetView && onNavigate(card.targetView)}
              className={cn(
                "focus-visible:outline-primary mt-2 text-left text-lg leading-tight font-bold tracking-tight transition-colors focus-visible:outline-2 @[1280px]:text-[19px]",
                isDark ? "hover:text-[#4a94ec]" : "hover:text-primary",
              )}
            >
              <AnimatedCompactValue
                value={card.value}
                isCurrency={card.isCurrency}
                duration={0.75}
              />
            </button>

            {card.details}
          </motion.section>
        );
      })}
    </div>
  );
}
