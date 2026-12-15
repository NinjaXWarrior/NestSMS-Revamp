"use client";

import { useId, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Gift, X } from "lucide-react";
import { CHRISTMAS_OFFER } from "./config";

const PERKS = [
  "Direct NTC & Ncell routes",
  "Custom Sender ID",
  "eSewa, Khalti & Fonepay",
  "24/7 local Nepal support",
] as const;

export type ChristmasOfferModalProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
};

/** Christmas offer modal (native <dialog>): offer copy + Rs 0.48 rate on the left, Nest Nepal model on the right. */
export default function ChristmasOfferModal({ dialogRef, onClose }: ChristmasOfferModalProps) {
  const uid = useId().replace(/:/g, "");
  const titleId = `${uid}-xmas-offer-title`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="xmas-offer-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="relative grid max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white text-slate-900 md:grid-cols-[1.2fr_0.8fr] md:overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Christmas offer"
          className="absolute top-4 right-4 z-30 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-500 ring-1 ring-black/8 backdrop-blur transition-colors hover:bg-white hover:text-gray-900"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        {/* Offer copy (spacing, radii and buttons match the quote modal in components/common/Modal) */}
        <div className="flex flex-col justify-center p-5 sm:p-6 md:p-8">
          <span className="bg-primary/8 text-primary inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
            <Gift className="size-3.5 shrink-0" aria-hidden="true" />
            Christmas Offer
          </span>

          <h2
            id={titleId}
            className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
          >
            Bulk SMS at <span className="text-primary whitespace-nowrap">Rs 0.48</span> per credit
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
            Our festive rate for OTPs, order alerts and holiday campaigns across NTC &amp; Ncell.
            Load credits, send, and only pay for what you use.
          </p>

          <div className="mt-5 flex items-end justify-between gap-4 rounded-lg bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] px-5 py-4 text-white">
            <div>
              <p className="text-xs font-medium text-white/75">
                Christmas rate<span className="sm:hidden"> · excl. VAT</span>
              </p>
              <p className="mt-0.5 text-3xl font-bold tracking-tight whitespace-nowrap tabular-nums">
                Rs 0.48
                <span className="ml-1 text-sm font-medium text-white/80">/ SMS credit</span>
              </p>
            </div>
            <p className="hidden pb-1 text-right text-xs text-white/75 sm:block">
              1 credit = 1 SMS
              <br />
              excl. VAT
            </p>
          </div>

          <ul className="mt-5 grid gap-x-5 gap-y-2.5 text-sm font-medium text-gray-700 sm:grid-cols-2">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <Check
                  className="text-primary size-4 shrink-0"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={CHRISTMAS_OFFER.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_1px_2px_0_rgba(16,24,40,0.04)] transition-transform duration-200 hover:scale-105 sm:w-auto"
            >
              <span>Claim Rs 0.48 Rate</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href="/#pricing"
              onClick={onClose}
              className="flex w-full items-center justify-center rounded-lg border border-gray-200 px-6 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-gray-300 hover:bg-gray-50 sm:w-auto"
            >
              View pricing
            </Link>
          </div>
        </div>

        {/* Model panel: same background and placement as the quote modal's ModalInfoPane */}
        <div className="relative hidden min-h-[460px] overflow-hidden text-white md:block">
          <Image
            src="/images/quote/background.avif"
            alt=""
            fill
            sizes="370px"
            className="object-cover object-center"
          />
          <div className="relative z-10 p-8">
            <p className="text-2xl font-bold tracking-tight">
              Send festive wishes to every customer
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-100">
              Our local team helps you plan and send your Christmas campaign.
            </p>
          </div>
          <Image
            src="/images/christmas/offer-model-support.webp"
            alt="Nest Nepal support team member with a headset, working on a laptop"
            width={1160}
            height={914}
            sizes="370px"
            className="absolute right-0 bottom-0 z-10 w-full object-contain object-bottom drop-shadow-2xl"
          />
        </div>
      </div>
    </dialog>
  );
}
