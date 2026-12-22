"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChristmasGiftOffer } from "./config";
import "./footer-gifts.css";

/** Shared by the footer gift boxes and Santa's dropped hero gifts: confetti burst + offer card. */

export type ConfettiPiece = {
  id: number;
  color: string;
  dx: number;
  dy: number;
  rot: number;
  w: number;
  round: boolean;
  delay: number;
};

export const CONFETTI_COLORS = [
  "#a11b23",
  "#cfa966",
  "#21523b",
  "#2375e0",
  "#ffffff",
  "#e8c882",
] as const;

export function makeConfetti(): ConfettiPiece[] {
  return Array.from({ length: 28 }, (_, i) => {
    const angle = (-90 + (Math.random() - 0.5) * 150) * (Math.PI / 180);
    const dist = 50 + Math.random() * 90;
    return {
      id: i,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      rot: (Math.random() - 0.5) * 900,
      w: 4 + Math.random() * 4,
      round: i % 4 === 0,
      delay: Math.random() * 0.12,
    };
  });
}

export function GiftConfetti({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <span className="gx-confetti" aria-hidden="true">
      {pieces.map((c) => (
        <i
          key={c.id}
          style={
            {
              "--dx": `${c.dx}px`,
              "--dy": `${c.dy}px`,
              "--rot": `${c.rot}deg`,
              width: c.w,
              height: c.round ? c.w : c.w * 1.8,
              borderRadius: c.round ? "50%" : 1,
              background: c.color,
              animationDelay: `${0.15 + c.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M17.415 14.382c-.298-.149-1.759-.867-2.031-.967s-.47-.148-.669.15c-.198.297-.767.966-.94 1.164c-.174.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.019-.458.13-.606c.134-.133.297-.347.446-.52s.198-.298.297-.497c.1-.198.05-.371-.025-.52c-.074-.149-.668-1.612-.916-2.207c-.241-.579-.486-.5-.668-.51c-.174-.008-.372-.01-.57-.01s-.52.074-.792.372c-.273.297-1.04 1.016-1.04 2.479c0 1.462 1.064 2.875 1.213 3.074s2.095 3.2 5.076 4.487c.71.306 1.263.489 1.694.625c.712.227 1.36.195 1.872.118c.57-.085 1.758-.719 2.006-1.413s.247-1.289.173-1.413s-.272-.198-.57-.347m-5.422 7.403h-.004a9.87 9.87 0 0 1-5.032-1.378l-.36-.214l-3.742.982l.999-3.648l-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.002-5.45 4.436-9.884 9.889-9.884a9.8 9.8 0 0 1 6.988 2.899a9.82 9.82 0 0 1 2.892 6.992c-.002 5.45-4.436 9.885-9.884 9.885m8.412-18.297A11.82 11.82 0 0 0 11.992 0C5.438 0 .102 5.335.1 11.892a11.86 11.86 0 0 0 1.587 5.945L0 24l6.304-1.654a11.9 11.9 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.892-11.893a11.82 11.82 0 0 0-3.48-8.413"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** The offer card that rises out of an opened gift, tinted to the gift's colours. */
export function GiftDealCard({
  gift,
  palette,
  className,
  onClose,
}: {
  gift: ChristmasGiftOffer;
  palette: { bow: "gold" | "crimson"; left: string; right: string };
  className?: string;
  onClose: () => void;
}) {
  const isExternal = /^https?:/.test(gift.href);
  return (
    <div
      role="region"
      aria-label={gift.title}
      className={cn("gx-deal", className)}
      style={
        {
          "--ac1": palette.bow === "crimson" ? "#8f161d" : palette.right,
          "--ac2": palette.bow === "crimson" ? "#b52029" : palette.left,
        } as CSSProperties
      }
    >
      <button type="button" aria-label="Close offer" className="gx-deal-x" onClick={onClose}>
        <X className="size-3.5" aria-hidden="true" />
      </button>
      <Image
        src="/images/christmas/santa-running.png"
        alt=""
        width={1400}
        height={1474}
        sizes="140px"
        className="gx-deal-santa"
      />
      <div className="gx-deal-text">
        <span className="gx-deal-badge">{gift.badge}</span>
        <b className="gx-deal-title">{gift.title}</b>
        <p className="gx-deal-desc">{gift.description}</p>
        <Link
          href={gift.href}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={onClose}
          className="gx-deal-cta"
        >
          {gift.icon === "whatsapp" ? (
            <WhatsAppIcon />
          ) : (
            <ArrowRight className="size-3.5" aria-hidden="true" />
          )}
          <span>{gift.cta}</span>
        </Link>
      </div>
    </div>
  );
}
