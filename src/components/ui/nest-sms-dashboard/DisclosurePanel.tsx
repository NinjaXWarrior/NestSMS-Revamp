"use client";

import { UserRound } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { RESELLER_DISCLOSURE } from "./data";
import { CARD_VARIANTS } from "./MotionPrimitives";

export function DisclosurePanel({ isDark }: { isDark: boolean }) {
  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Disclosure"
      className={cn(
        "flex h-full min-w-0 flex-col justify-between rounded-xl border p-3.5 transition-colors",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div>
        <div className="mb-3 flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <UserRound className="size-3.5" aria-hidden="true" />
          </span>
          <h3 className="text-[13px] font-semibold tracking-tight">Disclosure</h3>
        </div>

        <div className="space-y-0.5">
          <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
            SMS Rate
          </p>
          <p className="text-[13px] font-semibold tabular-nums">{RESELLER_DISCLOSURE.smsRate}</p>
        </div>

        <div className="mt-3.5 space-y-2">
          <h4 className="text-[13px] font-semibold tracking-tight">KYC Registered Under</h4>

          <div className="space-y-0.5">
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>Name</p>
            <p className="text-[12.5px] font-medium">{RESELLER_DISCLOSURE.kycName}</p>
          </div>

          <div className="space-y-0.5">
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>Email</p>
            <p className="text-[12.5px] font-medium break-all">{RESELLER_DISCLOSURE.kycEmail}</p>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mt-3 rounded-lg border p-3",
          isDark ? "border-[#4a94ec]/35 bg-[#4a94ec]/12" : "border-primary/40 bg-primary/10",
        )}
      >
        <div className="space-y-0.5">
          <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-600")}>
            Account Manager
          </p>
          <p className="text-[12.5px] font-semibold">{RESELLER_DISCLOSURE.accountManagerName}</p>
        </div>

        <div className="mt-2 space-y-0.5">
          <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-600")}>
            Manager&apos;s Number
          </p>
          <p className="text-[12.5px] font-semibold tabular-nums">
            {RESELLER_DISCLOSURE.accountManagerPhone}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
