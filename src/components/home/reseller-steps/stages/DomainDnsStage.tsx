"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronRight, Copy, Globe, Server, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type DomainStepIndex = 0 | 1 | 2 | 3;

const DOMAIN_STEPS: Array<{ index: DomainStepIndex; label: string }> = [
  { index: 0, label: "Root domain" },
  { index: 1, label: "Verify ownership" },
  { index: 2, label: "Service URLs" },
  { index: 3, label: "CNAME point" },
];

const CNAME_RECORDS = [
  {
    id: "api",
    label: "API subdomain (Backend)",
    host: "api.yourcompany.com",
    target: "api.nestsms.com",
  },
  {
    id: "frontend",
    label: "Frontend subdomain (Login)",
    host: "sms.yourcompany.com",
    target: "myaccount.nestsms.com",
  },
];

/**
 * Matches Screenshot 1 (`DomainSetupSection.tsx`):
 * 1 Root domain -> 2 Verify ownership (TXT) -> 3 Service URLs (Backend + Frontend) -> 4 CNAME point.
 */
export function DomainDnsStage() {
  const [activeStep, setActiveStep] = useState<DomainStepIndex>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(value);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1500);
  };

  return (
    <div className="rounded-[2rem] border border-slate-200/80 bg-white p-7 font-sans shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] sm:p-9">
      {/* Exact 4-step DomainSetupSection stepper */}
      <ol className="mb-6 flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-5 text-[13px] sm:text-sm">
        {DOMAIN_STEPS.map((item, index) => {
          const isDone = item.index < activeStep;
          const isActive = item.index === activeStep;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveStep(item.index)}
                className="inline-flex items-center gap-1.5 text-left"
              >
                <span
                  className={cn(
                    "flex size-5.5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors",
                    isDone
                      ? "bg-emerald-500 text-white"
                      : isActive
                        ? "bg-primary text-white"
                        : "bg-slate-200 text-slate-600",
                  )}
                >
                  {isDone ? <Check className="size-3" aria-hidden="true" /> : item.index + 1}
                </span>
                <span
                  className={cn(
                    "transition-colors",
                    isActive
                      ? "font-semibold text-slate-900"
                      : "font-medium text-slate-500 hover:text-slate-800",
                  )}
                >
                  {item.label}
                </span>
              </button>
              {index < DOMAIN_STEPS.length - 1 && (
                <ChevronRight className="size-3.5 text-slate-300" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>

      {/* Step 1: Root Domain (Screenshot 1) */}
      {activeStep === 0 && (
        <div className="space-y-4">
          <div>
            <p className="text-base font-bold text-slate-900">Add your root domain</p>
            <p className="mt-1 text-sm text-slate-600">
              Enter the root domain your clients will use.
            </p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-600">Root Domain</span>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex min-w-44 flex-1 items-center rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-800">
                yourcompany.com
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="bg-primary hover:bg-primary/90 inline-flex items-center gap-1.5 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                Add domain
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Verify Ownership (TXT) */}
      {activeStep === 1 && (
        <div className="space-y-4">
          <div>
            <p className="text-base font-bold text-slate-900">Prove you own yourcompany.com</p>
            <p className="mt-1 text-sm text-slate-600">
              Add this TXT record to auto-assign{" "}
              <strong className="font-semibold text-slate-900">api.yourcompany.com</strong>.
            </p>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-500">Record Type</span>
              <span className="text-primary rounded-md bg-blue-50 px-2.5 py-0.5 font-semibold">
                TXT
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 pt-2.5 text-xs">
              <div className="min-w-0">
                <span className="block text-slate-500">Name / Host</span>
                <span className="font-semibold text-slate-900">_nestsms-challenge</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("txt-host", "_nestsms-challenge")}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-600 hover:text-slate-900"
              >
                {copiedId === "txt-host" ? (
                  <Check className="size-3 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="size-3" aria-hidden="true" />
                )}
                {copiedId === "txt-host" ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 pt-2.5 text-xs">
              <div className="min-w-0">
                <span className="block text-slate-500">Value</span>
                <span className="block truncate font-semibold text-slate-900 tabular-nums">
                  9f4a81c2e7b0d513
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("txt-val", "9f4a81c2e7b0d513")}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-600 hover:text-slate-900"
              >
                {copiedId === "txt-val" ? (
                  <Check className="size-3 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="size-3" aria-hidden="true" />
                )}
                {copiedId === "txt-val" ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="bg-primary hover:bg-primary/90 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Verify domain
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Backend API + Frontend Login Service URLs */}
      {activeStep === 2 && (
        <div className="space-y-4">
          <div>
            <p className="text-base font-bold text-slate-900">Choose your frontend URL</p>
            <p className="mt-1 text-sm text-slate-600">
              Pick the login subdomain for your clients.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Server className="text-primary size-3.5" aria-hidden="true" />
                Backend URL (assigned)
              </span>
              <span className="mt-1 block text-sm font-semibold text-slate-900">
                api.yourcompany.com
              </span>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Globe className="text-primary size-3.5" aria-hidden="true" />
                Frontend URL
              </span>
              <span className="mt-1 block text-sm font-semibold text-slate-900">
                sms.yourcompany.com
              </span>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveStep(3)}
              className="bg-primary hover:bg-primary/90 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Save &amp; point CNAMEs
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Both Backend & Frontend CNAMEs */}
      {activeStep === 3 && (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs text-amber-950">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>
              Set both CNAME records to <strong>DNS only</strong> (grey cloud).
            </span>
          </div>

          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {CNAME_RECORDS.map((record) => (
              <div
                key={record.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="block text-slate-500">{record.label}</span>
                  <span className="block truncate text-sm font-semibold text-slate-900">
                    {record.host}{" "}
                    <span className="font-normal text-slate-400">→ {record.target}</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(record.id, record.target)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  {copiedId === record.id ? (
                    <Check className="size-3 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3" aria-hidden="true" />
                  )}
                  {copiedId === record.id ? "Copied" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
