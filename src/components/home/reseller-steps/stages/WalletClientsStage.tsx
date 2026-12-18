"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type PaymentGatewayId = "esewa" | "khalti" | "fonepay";

const QUICK_AMOUNTS = [2500, 5000, 10000, 25000];
const SAMPLE_RESELLER_RATE = 0.65;
const VAT_RATE = 0.13;

const PAYMENT_GATEWAYS: Array<{
  id: PaymentGatewayId;
  label: string;
  logoSrc: string;
}> = [
  { id: "esewa", label: "eSewa", logoSrc: "/images/shared/payments/esewa.svg" },
  { id: "khalti", label: "Khalti", logoSrc: "/images/shared/payments/khalti.svg" },
  { id: "fonepay", label: "Fonepay", logoSrc: "/images/shared/payments/fonepay.svg" },
];

export function WalletClientsStage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(5000);
  const [selectedGateway, setSelectedGateway] = useState<PaymentGatewayId>("esewa");

  const estimatedCredits = Math.floor(selectedAmount / SAMPLE_RESELLER_RATE);
  const vatAmount = selectedAmount * VAT_RATE;
  const totalAmount = selectedAmount + vatAmount;

  return (
    <div className="rounded-[2rem] border border-slate-200/80 bg-white p-7 font-sans shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] sm:p-9">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-bold text-slate-900">Load Wallet Balance</p>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Min Rs. 2,500 + 13% VAT
          </span>
        </div>

        <div className="flex items-baseline justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-4">
          <span className="text-sm font-medium text-slate-500">Top-up Amount</span>
          <span className="text-2xl font-bold text-slate-900 tabular-nums">
            Rs. {selectedAmount.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {QUICK_AMOUNTS.map((amountValue) => (
            <button
              key={amountValue}
              type="button"
              onClick={() => setSelectedAmount(amountValue)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                selectedAmount === amountValue
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200",
              )}
            >
              Rs. {amountValue.toLocaleString("en-IN")}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {PAYMENT_GATEWAYS.map((gateway) => {
            const isSelected = selectedGateway === gateway.id;
            return (
              <button
                key={gateway.id}
                type="button"
                onClick={() => setSelectedGateway(gateway.id)}
                aria-label={`Select ${gateway.label}`}
                aria-pressed={isSelected}
                className={cn(
                  "flex items-center justify-center rounded-2xl border px-4 py-4 transition",
                  isSelected
                    ? "border-primary bg-primary/5 ring-primary/20 ring-2"
                    : "border-slate-200 bg-white hover:border-slate-300",
                )}
              >
                <Image
                  src={gateway.logoSrc}
                  alt={gateway.label}
                  width={68}
                  height={20}
                  className="h-5 w-auto object-contain"
                />
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-sm">
          <div className="flex items-center justify-between text-slate-600">
            <span>Estimated SMS credits</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {estimatedCredits.toLocaleString("en-IN")} SMS
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>VAT (13%)</span>
            <span className="font-medium text-rose-600 tabular-nums">
              + Rs. {vatAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-2.5">
            <span className="font-semibold text-slate-800">VAT inclusive amount</span>
            <span className="text-base font-bold text-emerald-600 tabular-nums">
              Rs. {totalAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
