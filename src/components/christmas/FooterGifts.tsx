"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { CHRISTMAS_FOOTER_GIFTS } from "./config";
import { GiftConfetti, GiftDealCard, makeConfetti, type ConfettiPiece } from "./GiftDealCard";
import "./footer-gifts.css";

type GiftPalette = {
  top: string;
  left: string;
  right: string;
  dark: string;
  ribbon: string;
  ribbonShade: string;
  bow: "gold" | "crimson";
};

// Harmonized with the realistic burgundy, champagne gold, and pine trees in footer-snow.png.
const PALETTES: readonly GiftPalette[] = [
  {
    // Holly Crimson
    top: "#c72c35",
    left: "#a11b23",
    right: "#781118",
    dark: "#590b10",
    ribbon: "#e8c882",
    ribbonShade: "#b59048",
    bow: "gold",
  },
  {
    // Champagne Gold
    top: "#e8cc92",
    left: "#cfa966",
    right: "#a88240",
    dark: "#85632a",
    ribbon: "#c42832",
    ribbonShade: "#8c161e",
    bow: "crimson",
  },
  {
    // Evergreen Pine
    top: "#2f6b4f",
    left: "#21523b",
    right: "#153828",
    dark: "#0d261b",
    ribbon: "#e8c882",
    ribbonShade: "#b59048",
    bow: "gold",
  },
  {
    // Deep Burgundy
    top: "#aa2434",
    left: "#871725",
    right: "#630e19",
    dark: "#470810",
    ribbon: "#e8c882",
    ribbonShade: "#b59048",
    bow: "gold",
  },
];

const SCALES = [1, 0.78, 0.9, 0.7] as const;

const BOW_MATRICES: readonly [string, number, string, string, string][] = [
  [
    "g0",
    0.4531,
    "0.104467",
    "0.922478",
    "matrix(-9.07537,-499.624,499.624,-9.07537,1393.07,733.8)",
  ],
  ["g1", 0.5, "0.133964", "0.811201", "matrix(37.7773,-647.651,647.651,37.7773,695.63,785.76)"],
  ["g2", 0.507, "0.0157272", "0.911198", "matrix(640.483,0,0,640.483,469.173,863.37)"],
  ["g3", 0.5, "0.0357525", "0.802873", "matrix(-747.64,0,0,747.64,1647.48,868.4)"],
  ["g4", 0.469, "0.313812", "0.661367", "matrix(456.91,0,0,456.91,827.225,554.34)"],
];

const BOW_THEMES = {
  gold: { start: "#c9a156", peak: "#f5e0a8", end: "#b88e44" },
  crimson: { start: "#b52029", peak: "#e0464f", end: "#8f141c" },
} as const;

function Defs({ uid }: { uid: string }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {(["gold", "crimson"] as const).map((theme) =>
          BOW_MATRICES.map(([suffix, peak, x1, x2, m]) => (
            <linearGradient
              key={`${theme}-${suffix}`}
              id={`${uid}-${theme}-${suffix}`}
              gradientUnits="userSpaceOnUse"
              x1={x1}
              y1="0"
              x2={x2}
              y2="0"
              gradientTransform={m}
            >
              <stop offset="0" stopColor={BOW_THEMES[theme].start} />
              <stop offset={peak} stopColor={BOW_THEMES[theme].peak} />
              <stop offset="1" stopColor={BOW_THEMES[theme].end} />
            </linearGradient>
          )),
        )}
        <radialGradient id={`${uid}-glow`}>
          <stop offset="0" stopColor="#000000" />
          <stop offset="0.6" stopColor="#0a0204" />
          <stop offset="1" stopColor="#2b0710" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Box({ p, uid }: { p: GiftPalette; uid: string }) {
  return (
    <svg viewBox="230 300 1640 1540" className="gx-svg" aria-hidden="true">
      <g className="gx-body">
        <path fill={p.top} d="M1050 816.65L355.15 615.91L1050 415.18L1744.85 615.91Z" />
        <path
          className="gx-inside"
          fill={`url(#${uid}-glow)`}
          d="M1050 792.6L438.4 615.9L1050 439.3L1661.6 615.9Z"
        />
        <path
          fill={p.left}
          d="M1050 816.65L1050 1803.43L741.8 1714.4L575.3 1666.3L355.15 1602.69L355.15 615.91L575.3 679.52L741.8 727.61Z"
        />
        <path
          fill={p.right}
          d="M1744.85 615.91L1744.85 1602.69L1503.54 1672.41L1337.06 1720.5L1050 1803.43L1050 816.65L1337.06 733.72L1503.54 685.62Z"
        />
        <path fill={p.dark} d="M355.15 858.33L575.31 921.94L575.31 1026.79L355.15 963.19Z" />
        <path
          fill={p.dark}
          d="M1050.01 920.69L1050.01 1163.93L741.8 1074.89L741.8 970.03L1050 1059.07Z"
        />
        <path fill={p.dark} d="M1050.01 1059.07L1376.75 964.68L1376.75 1069.53L1050.01 1163.93Z" />
        <path fill={p.dark} d="M1744.85 858.33L1744.85 963.19L1543.23 1021.44L1543.23 916.58Z" />
        <path fill={p.ribbonShade} d="M741.8 970.03L741.8 1074.89L575.31 1026.79L575.31 921.94Z" />
        <path
          fill={p.ribbonShade}
          d="M1543.23 916.58L1543.23 1021.44L1376.75 1069.53L1376.75 964.68Z"
        />
        <path fill={p.ribbon} d="M575.31 1026.79L741.8 1074.89L741.8 1714.4L575.31 1666.3Z" />
        <path
          fill={p.ribbon}
          d="M1376.75 1069.53L1543.23 1021.44L1543.23 1658.53L1376.75 1706.62Z"
        />
      </g>
      <g className="gx-lid">
        <path
          fill={p.top}
          d="M1832.9 589.67L1543.23 673.35L1370.16 723.35L1050 815.84L763.45 733.06L602.46 686.55L267.11 589.67L569.7 502.26L742.76 452.26L1050 363.5L1336.7 446.33L1497.69 492.83Z"
        />
        <path fill={p.left} d="M1050 815.84L1050 1059.07L267.11 832.9L267.1 589.67Z" />
        <path fill={p.right} d="M1832.89 589.67L1832.89 832.9L1050.01 1059.07L1050 815.84Z" />
        <path fill={p.ribbon} d="M1470.53 485.98L741.8 727.61L575.31 679.7L1309.54 439.48Z" />
        <path fill={p.ribbon} d="M1543.23 673.35L1370.16 723.35L569.7 502.26L742.76 452.26Z" />
        <path fill={p.ribbon} d="M741.8 727.61L741.8 970.03L575.31 921.94L575.31 679.52Z" />
        <path fill={p.ribbon} d="M1543.23 671.75L1543.23 916.58L1376.75 964.68L1376.75 719.84Z" />
        <path
          fill={`url(#${uid}-${p.bow}-g0)`}
          d="M1056.47 585.68C1056.47 585.68 1276.94 278.87 1549.83 297.37C1731.76 309.71 1835.06 639.64 1522.08 656.6C1209.1 673.56 1056.47 585.68 1056.47 585.68C1056.47 585.68 1491.24 611.89 1552.92 551.76C1630.73 475.89 1619.21 403.75 1454.24 402.21C1341.6 401.16 1056.47 585.68 1056.47 585.68Z"
        />
        <path
          fill={`url(#${uid}-${p.bow}-g1)`}
          d="M1043.18 585.68C1043.18 585.68 822.71 278.87 549.81 297.37C367.88 309.71 264.59 639.64 577.56 656.6C890.54 673.56 1043.18 585.68 1043.18 585.68C1043.18 585.68 608.4 611.89 546.73 551.76C468.91 475.89 480.43 403.75 645.4 402.21C758.04 401.16 1043.18 585.68 1043.18 585.68Z"
        />
        <path
          fill={`url(#${uid}-${p.bow}-g2)`}
          d="M1052.78 615.91C1052.78 615.91 944.86 793.22 773.72 820.97C602.59 848.72 479.25 787.05 479.25 787.05L662.71 928.78L618.52 1110.82C618.52 1110.82 889.36 995.19 961.82 863.37C1034.28 731.55 1052.78 615.91 1052.78 615.91Z"
        />
        <path
          fill={`url(#${uid}-${p.bow}-g3)`}
          d="M1047.22 620.95C1047.22 620.95 1155.14 798.25 1326.28 826C1497.41 853.76 1620.75 792.08 1620.75 792.08L1437.28 933.81L1481.48 1115.86C1481.48 1115.86 1210.64 1000.22 1138.18 868.4C1065.72 736.58 1047.22 620.95 1047.22 620.95Z"
        />
        <path
          fill={`url(#${uid}-${p.bow}-g4)`}
          d="M1068.36 669.2L1031.66 669.2C997.95 669.2 970.61 641.87 970.61 608.15L970.61 500.53C970.61 466.81 997.95 439.48 1031.66 439.48L1068.36 439.48C1102.08 439.48 1129.41 466.81 1129.41 500.53L1129.41 608.15C1129.41 641.87 1102.08 669.2 1068.36 669.2Z"
        />
      </g>
    </svg>
  );
}

/** Four interactive Christmas gift boxes resting on the footer snow. */
export default function FooterGifts() {
  const uid = useId().replace(/:/g, "");
  const rowRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (openIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (rowRef.current && !rowRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openIndex]);

  const toggle = (i: number) => {
    if (openIndex === i) {
      setOpenIndex(null);
      return;
    }
    setConfetti(makeConfetti());
    setOpenIndex(i);
  };

  const activeGift = openIndex !== null ? CHRISTMAS_FOOTER_GIFTS[openIndex] : null;
  const activePalette = openIndex !== null ? PALETTES[openIndex % PALETTES.length] : null;

  return (
    <div
      ref={rowRef}
      id="christmas-gifts"
      className="gx-row pointer-events-none absolute right-0 bottom-[1.6vw] left-0 z-30 flex items-end justify-center -space-x-3 sm:right-auto sm:left-1/2 sm:-translate-x-[58%] sm:justify-start sm:-space-x-4"
      style={{ "--u": "clamp(46px, 5.2vw, 78px)" } as CSSProperties}
    >
      <span className="gx-snow-shadow" aria-hidden="true" />
      <Defs uid={uid} />
      {CHRISTMAS_FOOTER_GIFTS.map((gift, i) => {
        const isOpen = openIndex === i;
        const palette = PALETTES[i % PALETTES.length];
        return (
          <div
            key={gift.title}
            className={`gx ${isOpen ? "is-open" : ""}`}
            style={
              {
                width: `calc(var(--u) * ${SCALES[i % SCALES.length]})`,
                "--d": `${i * 0.4}s`,
                "--lx": i < 2 ? "-900px" : "900px",
                "--lr": i < 2 ? "-38deg" : "38deg",
              } as CSSProperties
            }
          >
            <button
              type="button"
              aria-label={`Open gift: ${gift.title}`}
              aria-expanded={isOpen}
              onClick={() => toggle(i)}
              className="gx-btn pointer-events-auto"
            >
              <Box p={palette} uid={uid} />
            </button>

            {isOpen && <GiftConfetti pieces={confetti} />}
          </div>
        );
      })}

      {activeGift && activePalette && openIndex !== null && (
        <GiftDealCard
          key={openIndex}
          gift={activeGift}
          palette={activePalette}
          className={openIndex < 2 ? "gx-deal-l" : "gx-deal-r"}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
