"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { onFirstInteraction, whenIdle } from "@/lib/idle";
import { cn } from "@/lib/utils";
import ChristmasOfferModal from "./ChristmasOfferModal";
import { CHRISTMAS_FOOTER_GIFTS } from "./config";
import { GiftConfetti, GiftDealCard, makeConfetti, type ConfettiPiece } from "./GiftDealCard";
import "./hero-santa-flight.css";

gsap.registerPlugin(MotionPathPlugin);

const VIEWBOX = "0 0 1200 360";

const SKY_ROUTES: readonly { d: string; dir: 1 | -1 }[] = [
  {
    dir: 1,
    d: "M-160 64C220 76 560 112 880 156C1060 182 1220 196 1400 206",
  },
  {
    dir: -1,
    d: "M1360 62C980 76 640 112 320 156C140 182 -20 196 -200 206",
  },
];

/** Gift size and where along each flight gifts drop, by hero width: smaller and fewer on
 *  phones, a bit less on tablets, the full set on desktop. */
function giftLayout(stageWidth: number): { size: number; drops: readonly number[] } {
  if (stageWidth < 640) return { size: 42, drops: [0.5] };
  if (stageWidth < 1024) return { size: 54, drops: [0.33, 0.67] };
  return { size: 70, drops: [0.24, 0.5, 0.76] };
}
const MAX_ACTIVE_GIFTS = 5;
// A landed gift stays this long, then fades away.
const GIFT_LIFETIME_S = 9;
// localStorage flag: the offer modal pops up on its own only on a visitor's first visit.
const OFFER_SEEN_KEY = "nestsms-xmas-offer-seen";
// Share of gift clicks that open the full offer modal; the rest open the small deal card.
const OFFER_MODAL_CHANCE = 0.5;
const SPARKLE_COLORS = ["#ffcf6b", "#fff4d2", "#ffe08a"] as const;

type GiftPalette = {
  top: string;
  left: string;
  right: string;
  dark: string;
  ribbon: string;
  ribbonShade: string;
  bow: "gold" | "crimson";
};

const GIFT_PALETTES: readonly GiftPalette[] = [
  {
    top: "#c72c35",
    left: "#a11b23",
    right: "#781118",
    dark: "#590b10",
    ribbon: "#e8c882",
    ribbonShade: "#b59048",
    bow: "gold",
  },
  {
    top: "#e8cc92",
    left: "#cfa966",
    right: "#a88240",
    dark: "#85632a",
    ribbon: "#c42832",
    ribbonShade: "#8c161e",
    bow: "crimson",
  },
  {
    top: "#2f6b4f",
    left: "#21523b",
    right: "#153828",
    dark: "#0d261b",
    ribbon: "#e8c882",
    ribbonShade: "#b59048",
    bow: "gold",
  },
  {
    top: "#aa2434",
    left: "#871725",
    right: "#630e19",
    dark: "#470810",
    ribbon: "#e8c882",
    ribbonShade: "#b59048",
    bow: "gold",
  },
];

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

type DroppedGift = {
  id: number;
  paletteIndex: number;
  startX: number;
  startY: number;
  startScale: number;
  landX: number;
  landY: number;
  size: number;
  sway: number;
};

// #region Top-layer exit helper (animate-to-from-top-layer)
let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialog: HTMLDialogElement) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}
// #endregion

function GiftArtwork({ palette, uid }: { palette: GiftPalette; uid: string }) {
  const theme = BOW_THEMES[palette.bow];
  return (
    <svg
      viewBox="230 280 1640 1560"
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {BOW_MATRICES.map(([suffix, peak, x1, x2, m]) => (
          <linearGradient
            key={suffix}
            id={`${uid}-${suffix}`}
            gradientUnits="userSpaceOnUse"
            x1={x1}
            y1="0"
            x2={x2}
            y2="0"
            gradientTransform={m}
          >
            <stop offset="0" stopColor={theme.start} />
            <stop offset={peak} stopColor={theme.peak} />
            <stop offset="1" stopColor={theme.end} />
          </linearGradient>
        ))}
        <radialGradient id={`${uid}-glow`}>
          <stop offset="0" stopColor="#000000" />
          <stop offset="0.6" stopColor="#0a0204" />
          <stop offset="1" stopColor="#2b0710" />
        </radialGradient>
      </defs>
      <path fill={palette.top} d="M1050 816.65L355.15 615.91L1050 415.18L1744.85 615.91Z" />
      <path
        className="hsf-inside"
        fill={`url(#${uid}-glow)`}
        d="M1050 792.6L438.4 615.9L1050 439.3L1661.6 615.9Z"
      />
      <path
        fill={palette.left}
        d="M1050 816.65L1050 1803.43L741.8 1714.4L575.3 1666.3L355.15 1602.69L355.15 615.91L575.3 679.52L741.8 727.61Z"
      />
      <path
        fill={palette.right}
        d="M1744.85 615.91L1744.85 1602.69L1503.54 1672.41L1337.06 1720.5L1050 1803.43L1050 816.65L1337.06 733.72L1503.54 685.62Z"
      />
      <path fill={palette.dark} d="M355.15 858.33L575.31 921.94L575.31 1026.79L355.15 963.19Z" />
      <path
        fill={palette.dark}
        d="M1050.01 920.69L1050.01 1163.93L741.8 1074.89L741.8 970.03L1050 1059.07Z"
      />
      <path
        fill={palette.dark}
        d="M1050.01 1059.07L1376.75 964.68L1376.75 1069.53L1050.01 1163.93Z"
      />
      <path
        fill={palette.dark}
        d="M1744.85 858.33L1744.85 963.19L1543.23 1021.44L1543.23 916.58Z"
      />
      <path
        fill={palette.ribbonShade}
        d="M741.8 970.03L741.8 1074.89L575.31 1026.79L575.31 921.94Z"
      />
      <path
        fill={palette.ribbonShade}
        d="M1543.23 916.58L1543.23 1021.44L1376.75 1069.53L1376.75 964.68Z"
      />
      <path fill={palette.ribbon} d="M575.31 1026.79L741.8 1074.89L741.8 1714.4L575.31 1666.3Z" />
      <path
        fill={palette.ribbon}
        d="M1376.75 1069.53L1543.23 1021.44L1543.23 1658.53L1376.75 1706.62Z"
      />
      <g className="hsf-lid">
        <path
          fill={palette.top}
          d="M1832.9 589.67L1543.23 673.35L1370.16 723.35L1050 815.84L763.45 733.06L602.46 686.55L267.11 589.67L569.7 502.26L742.76 452.26L1050 363.5L1336.7 446.33L1497.69 492.83Z"
        />
        <path fill={palette.left} d="M1050 815.84L1050 1059.07L267.11 832.9L267.1 589.67Z" />
        <path fill={palette.right} d="M1832.89 589.67L1832.89 832.9L1050.01 1059.07L1050 815.84Z" />
        <path fill={palette.ribbon} d="M1470.53 485.98L741.8 727.61L575.31 679.7L1309.54 439.48Z" />
        <path
          fill={palette.ribbon}
          d="M1543.23 673.35L1370.16 723.35L569.7 502.26L742.76 452.26Z"
        />
        <path fill={palette.ribbon} d="M741.8 727.61L741.8 970.03L575.31 921.94L575.31 679.52Z" />
        <path
          fill={palette.ribbon}
          d="M1543.23 671.75L1543.23 916.58L1376.75 964.68L1376.75 719.84Z"
        />
        <path
          fill={`url(#${uid}-g0)`}
          d="M1056.47 585.68C1056.47 585.68 1276.94 278.87 1549.83 297.37C1731.76 309.71 1835.06 639.64 1522.08 656.6C1209.1 673.56 1056.47 585.68 1056.47 585.68C1056.47 585.68 1491.24 611.89 1552.92 551.76C1630.73 475.89 1619.21 403.75 1454.24 402.21C1341.6 401.16 1056.47 585.68 1056.47 585.68Z"
        />
        <path
          fill={`url(#${uid}-g1)`}
          d="M1043.18 585.68C1043.18 585.68 822.71 278.87 549.81 297.37C367.88 309.71 264.59 639.64 577.56 656.6C890.54 673.56 1043.18 585.68 1043.18 585.68C1043.18 585.68 608.4 611.89 546.73 551.76C468.91 475.89 480.43 403.75 645.4 402.21C758.04 401.16 1043.18 585.68 1043.18 585.68Z"
        />
        <path
          fill={`url(#${uid}-g2)`}
          d="M1052.78 615.91C1052.78 615.91 944.86 793.22 773.72 820.97C602.59 848.72 479.25 787.05 479.25 787.05L662.71 928.78L618.52 1110.82C618.52 1110.82 889.36 995.19 961.82 863.37C1034.28 731.55 1052.78 615.91 1052.78 615.91Z"
        />
        <path
          fill={`url(#${uid}-g3)`}
          d="M1047.22 620.95C1047.22 620.95 1155.14 798.25 1326.28 826C1497.41 853.76 1620.75 792.08 1620.75 792.08L1437.28 933.81L1481.48 1115.86C1481.48 1115.86 1210.64 1000.22 1138.18 868.4C1065.72 736.58 1047.22 620.95 1047.22 620.95Z"
        />
        <path
          fill={`url(#${uid}-g4)`}
          d="M1068.36 669.2L1031.66 669.2C997.95 669.2 970.61 641.87 970.61 608.15L970.61 500.53C970.61 466.81 997.95 439.48 1031.66 439.48L1068.36 439.48C1102.08 439.48 1129.41 466.81 1129.41 500.53L1129.41 608.15C1129.41 641.87 1102.08 669.2 1068.36 669.2Z"
        />
      </g>
    </svg>
  );
}

function DroppedGiftItem({
  gift,
  open,
  onOpen,
  onExpire,
}: {
  gift: DroppedGift;
  /** Set while this gift's offer card is showing: its confetti burst and which way the lid flies. */
  open: { confetti: ConfettiPiece[]; toLeft: boolean } | null;
  onOpen: (id: number) => void;
  onExpire: (id: number) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const dropRef = useRef<HTMLDivElement>(null);
  const lifeRef = useRef<gsap.core.Animation | null>(null);
  const [landed, setLanded] = useState(false);
  const isOpen = open !== null;

  // Hold the gift on the floor while its offer is open; its fade-out timer resumes on close.
  useEffect(() => {
    if (isOpen) lifeRef.current?.pause();
    else lifeRef.current?.resume();
  }, [isOpen]);

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { x: gift.landX, y: gift.landY, scale: 1, opacity: 1, rotation: 0 });
      const raf = requestAnimationFrame(() => setLanded(true));
      const fade = gsap.to(el, {
        opacity: 0,
        delay: GIFT_LIFETIME_S,
        duration: 0.6,
        onComplete: () => onExpire(gift.id),
      });
      lifeRef.current = fade;
      return () => {
        cancelAnimationFrame(raf);
        fade.kill();
      };
    }

    const duration = 2.4 + (gift.id % 3) * 0.2;
    const midX = gift.landX + gift.sway;

    const tl = gsap.timeline({ onComplete: () => onExpire(gift.id) });
    lifeRef.current = tl;

    gsap.set(el, {
      x: gift.startX,
      y: gift.startY,
      scale: gift.startScale,
      opacity: 0.85,
      rotation: -12,
    });

    tl.to(
      el,
      {
        y: gift.landY,
        duration,
        ease: "bounce.out",
      },
      0,
    )
      .to(
        el,
        {
          keyframes: [
            { x: midX, duration: duration * 0.45, ease: "sine.inOut" },
            { x: gift.landX, duration: duration * 0.55, ease: "sine.inOut" },
          ],
        },
        0,
      )
      .to(
        el,
        {
          scale: 1,
          opacity: 1,
          duration: duration * 0.5,
          ease: "power2.out",
        },
        0,
      )
      .to(
        el,
        {
          keyframes: [
            { rotation: 12, duration: duration * 0.24, ease: "sine.inOut" },
            { rotation: -7, duration: duration * 0.26, ease: "sine.inOut" },
            { rotation: 3, duration: duration * 0.25, ease: "sine.inOut" },
            { rotation: 0, duration: duration * 0.25, ease: "power1.out" },
          ],
        },
        0,
      )
      .call(() => setLanded(true), [], duration)
      // Shrink and fade out softly after a while on the floor.
      .to(
        el,
        { opacity: 0, scale: 0.8, y: gift.landY + 8, duration: 0.9, ease: "power2.in" },
        duration + GIFT_LIFETIME_S,
      );

    return () => {
      tl.kill();
    };
  }, [gift, onExpire]);

  const palette = GIFT_PALETTES[gift.paletteIndex % GIFT_PALETTES.length];

  return (
    <div
      ref={dropRef}
      className="hsf-dropped-gift"
      style={{
        width: gift.size,
        height: Math.round(gift.size * (1540 / 1640)),
      }}
    >
      <div
        className={cn(
          "h-full w-full",
          landed && !isOpen && "hsf-gift-idle",
          isOpen && "hsf-gift-open",
        )}
        style={
          {
            "--hd": `${(gift.id % 4) * 0.45}s`,
            // Lid tips off toward the outer edge (it's in the SVG's 1640-wide user units).
            "--lx": open?.toLeft ? "-900px" : "900px",
            "--lr": open?.toLeft ? "-38deg" : "38deg",
          } as CSSProperties
        }
      >
        <button
          type="button"
          onClick={() => onOpen(gift.id)}
          aria-label="Open Christmas gift"
          aria-expanded={isOpen}
          className="hsf-gift-btn"
        >
          <GiftArtwork palette={palette} uid={uid} />
        </button>
        {open && <GiftConfetti pieces={open.confetti} />}
      </div>
    </div>
  );
}

/**
 * Santa's sleigh and reindeer flying with far-to-near depth + scroll/pointer parallax,
 * golden stardust sparkles, and multi-gift physics drops to the bottom of the hero.
 */
export default function HeroSantaFlight() {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollParallaxRef = useRef<HTMLDivElement>(null);
  const pointerParallaxRef = useRef<HTMLDivElement>(null);
  const dustLayerRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const sleighBtnRef = useRef<HTMLButtonElement>(null);
  const sleighArtRef = useRef<HTMLSpanElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const giftCounterRef = useRef(0);
  const lastDustAtRef = useRef(0);

  const [gifts, setGifts] = useState<DroppedGift[]>([]);
  const [openGift, setOpenGift] = useState<{
    id: number;
    confetti: ConfettiPiece[];
    stageWidth: number;
  } | null>(null);
  const openGiftIdRef = useRef<number | null>(null);
  useEffect(() => {
    openGiftIdRef.current = openGift?.id ?? null;
  }, [openGift]);
  const closeGift = useCallback(() => setOpenGift(null), []);
  const openGiftOffer = useCallback((id: number) => {
    const dialog = dialogRef.current;
    if (
      openGiftIdRef.current !== id &&
      dialog &&
      !dialog.open &&
      Math.random() < OFFER_MODAL_CHANCE
    ) {
      setOpenGift(null);
      dialog.showModal();
      return;
    }
    const stageWidth = stageRef.current?.clientWidth ?? 0;
    setOpenGift((cur) => (cur?.id === id ? null : { id, confetti: makeConfetti(), stageWidth }));
  }, []);

  // Close the gift's offer card on Escape or a click anywhere outside it / its gift.
  useEffect(() => {
    if (!openGift) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeGift();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest(".gx-deal, .hsf-dropped-gift")) closeGift();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [openGift, closeGift]);

  const removeGift = useCallback(
    (id: number) => setGifts((prev) => prev.filter((g) => g.id !== id)),
    [],
  );

  const dropGiftFromSleigh = useCallback(() => {
    const stage = stageRef.current;
    const sleigh = sleighBtnRef.current;
    if (!stage || !sleigh) return;

    const stageRect = stage.getBoundingClientRect();
    const sleighRect = sleigh.getBoundingClientRect();
    if (stageRect.width < 100 || stageRect.height < 200) return;

    const giftSize = giftLayout(stageRect.width).size;
    const startX = sleighRect.left - stageRect.left + sleighRect.width * 0.35 - giftSize / 2;
    const startY = sleighRect.top - stageRect.top + sleighRect.height * 0.65 - giftSize / 2;
    const currentScale = Number(gsap.getProperty(sleigh, "scale")) || 0.7;
    const landY = Math.max(260, stageRect.height - giftSize - 18);

    const id = ++giftCounterRef.current;
    const drift = (id % 2 === 0 ? 1 : -1) * (18 + (id % 3) * 14);

    setGifts((prev) => {
      const minX = 24;
      const maxX = Math.max(minX, stageRect.width - giftSize - 24);
      let candidateX = Math.min(maxX, Math.max(minX, startX + drift));

      for (let attempt = 0; attempt < 6; attempt += 1) {
        const collision = prev.some((g) => Math.abs(g.landX - candidateX) < giftSize + 14);
        if (!collision) break;
        const step = (attempt % 2 === 0 ? 1 : -1) * (giftSize + 22) * (Math.floor(attempt / 2) + 1);
        candidateX = Math.min(maxX, Math.max(minX, candidateX + step));
      }

      const nextGift: DroppedGift = {
        id,
        paletteIndex: (id - 1) % GIFT_PALETTES.length,
        startX,
        startY,
        startScale: Math.min(0.85, Math.max(0.32, currentScale * 0.72)),
        landX: candidateX,
        landY,
        size: giftSize,
        sway: id % 2 === 0 ? 22 : -22,
      };
      // Trim the oldest, but never the gift whose offer card is open.
      const open = prev.filter((g) => g.id === openGiftIdRef.current);
      const rest = prev.filter((g) => g.id !== openGiftIdRef.current);
      return [...open, ...rest.slice(-(MAX_ACTIVE_GIFTS - 1 - open.length)), nextGift];
    });
  }, []);

  // Scroll + subtle pointer parallax for the sky plane
  useEffect(() => {
    const scrollLayer = scrollParallaxRef.current;
    const pointerLayer = pointerParallaxRef.current;
    if (!scrollLayer || !pointerLayer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const setScrollY = gsap.quickTo(scrollLayer, "y", { duration: 0.45, ease: "power2.out" });
    const onScroll = () => {
      setScrollY(Math.min(90, window.scrollY * 0.14));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let removePointer = () => {};
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const setPtrX = gsap.quickTo(pointerLayer, "x", { duration: 0.7, ease: "power2.out" });
      const setPtrY = gsap.quickTo(pointerLayer, "y", { duration: 0.7, ease: "power2.out" });
      const onMove = (e: PointerEvent) => {
        const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        setPtrX(-nx * 14);
        setPtrY(-ny * 8);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      removePointer = () => window.removeEventListener("pointermove", onMove);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      removePointer();
    };
  }, []);

  // Santa sleigh GSAP flight + far-to-near depth + golden stardust sparkles
  useEffect(() => {
    const stage = stageRef.current;
    const route = routeRef.current;
    const sleigh = sleighBtnRef.current;
    const art = sleighArtRef.current;
    const dustLayer = dustLayerRef.current;
    if (!stage || !route || !sleigh || !art || !dustLayer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      route.setAttribute("d", SKY_ROUTES[0].d);
      gsap.set(sleigh, {
        opacity: 1,
        scale: 0.85,
        filter: "blur(0px)",
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          start: 0.74,
          end: 0.74,
        },
      });
      const raf = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const { size: giftSize, drops } = giftLayout(rect.width);
        const landY = Math.max(260, rect.height - giftSize - 18);
        // Reduced motion: the gifts sit still, as many as a flight would drop, spread across.
        const spots =
          drops.length === 1 ? [0.5] : drops.length === 2 ? [0.25, 0.75] : [0.18, 0.5, 0.82];
        setGifts(
          spots.map((frac, idx) => ({
            id: idx + 1,
            paletteIndex: idx % GIFT_PALETTES.length,
            startX: rect.width * frac - giftSize / 2,
            startY: landY,
            startScale: 1,
            landX: Math.max(
              24,
              Math.min(rect.width - giftSize - 24, rect.width * frac - giftSize / 2),
            ),
            landY,
            size: giftSize,
            sway: 0,
          })),
        );
      });
      return () => cancelAnimationFrame(raf);
    }

    const emitSparkle = (currentScale: number) => {
      const stageRect = stage.getBoundingClientRect();
      const sleighRect = sleigh.getBoundingClientRect();
      const x = sleighRect.left - stageRect.left + sleighRect.width * 0.25;
      const y = sleighRect.top - stageRect.top + sleighRect.height * 0.58;
      const size = Math.max(2.5, Math.min(5.5, 2.5 + currentScale * 2.4));

      const dot = document.createElement("span");
      dot.className = "hsf-dust";
      const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.background = color;
      dot.style.boxShadow = `0 0 ${Math.round(size * 2.2)}px ${color}`;
      dustLayer.appendChild(dot);

      const dustDuration = 0.9 + Math.random() * 0.45;
      gsap.fromTo(
        dot,
        { x, y, scale: 0.3, opacity: 0.9 },
        {
          x: x + (Math.random() - 0.5) * 28,
          y: y + 14 + Math.random() * 18,
          duration: dustDuration,
          ease: "power1.out",
          onComplete: () => dot.remove(),
        },
      );
      gsap.to(dot, {
        keyframes: [
          { scale: 1.15, opacity: 0.95, duration: dustDuration * 0.22, ease: "power1.out" },
          { scale: 0, opacity: 0, duration: dustDuration * 0.78, ease: "power1.in" },
        ],
      });
    };

    let pass = 0;
    let flight: gsap.core.Timeline | undefined;
    let timer = 0;
    let visible = true;
    let waiting = false;

    const runPass = () => {
      const current = SKY_ROUTES[pass % SKY_ROUTES.length];
      // Read per flight so resizing the window changes the next flight's drops.
      const drops = giftLayout(stage.getBoundingClientRect().width).drops;
      const droppedMarks = drops.map(() => false);
      route.setAttribute("d", current.d);
      art.style.transform = current.dir === 1 ? "" : "scaleY(-1)";

      gsap.set(sleigh, { opacity: 0.55, scale: 0.32, filter: "blur(1.2px)" });

      flight = gsap.timeline({
        onComplete() {
          pass += 1;
          timer = window.setTimeout(() => {
            if (visible) runPass();
            else waiting = true;
          }, 2000); // pause between flights: a sleigh about every 10s
        },
      });

      flight.to(
        sleigh,
        {
          duration: 7.8,
          ease: "power1.inOut",
          motionPath: {
            path: route,
            align: route,
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
          },
          onUpdate() {
            const ratio = this.ratio;
            const now = performance.now();
            if (ratio > 0.06 && ratio < 0.94 && now - lastDustAtRef.current >= 100) {
              lastDustAtRef.current = now;
              emitSparkle(Number(gsap.getProperty(sleigh, "scale")) || 0.7);
            }
            drops.forEach((mark, idx) => {
              if (!droppedMarks[idx] && ratio >= mark) {
                droppedMarks[idx] = true;
                dropGiftFromSleigh();
              }
            });
          },
        },
        0,
      );

      // Far-to-near depth scaling & atmospheric sharpening
      flight.to(
        sleigh,
        {
          scale: 1.16,
          filter: "blur(0px)",
          duration: 7.8,
          ease: "power1.in",
        },
        0,
      );

      // Opacity rises as Santa nears foreground, then fades softly on exit
      flight.to(
        sleigh,
        {
          keyframes: [
            { opacity: 0.85, duration: 1.4, ease: "sine.out" },
            { opacity: 1, duration: 5.9, ease: "none" },
            { opacity: 0, duration: 0.5, ease: "power1.in" },
          ],
        },
        0,
      );
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && waiting) {
          waiting = false;
          timer = window.setTimeout(runPass, 400);
        }
      },
      { threshold: 0.1 },
    );
    io.observe(stage);

    // Fly only once the page has loaded: a sleigh crossing the hero during load hurts Speed Index.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      cancelIdle();
      cancelInteraction();
      timer = window.setTimeout(runPass, 450);
    };
    let idleTimer = 0;
    const cancelIdle = whenIdle(() => {
      idleTimer = window.setTimeout(start, 3000);
    });
    const cancelInteraction = onFirstInteraction(start);

    return () => {
      cancelIdle();
      cancelInteraction();
      clearTimeout(idleTimer);
      io.disconnect();
      clearTimeout(timer);
      flight?.kill();
      dustLayer.replaceChildren();
    };
  }, [dropGiftFromSleigh]);

  // Native <dialog> fallback for light dismiss (closedby="any") and top-layer exit animation
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      void closeTopLayer(dialog);
    };
    dialog.addEventListener("cancel", handleCancel);

    let cleanupClosedBy = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          void closeTopLayer(dialog);
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupClosedBy = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      cleanupClosedBy();
    };
  }, []);

  const closeModal = useCallback(() => {
    if (dialogRef.current) {
      void closeTopLayer(dialogRef.current);
    }
  }, []);

  // Pop the offer once per visitor, shortly after their first scroll, tap or mouse move. Opening it
  // on a timer covered the page while it was still loading and wrecked Speed Index.
  useEffect(() => {
    const seen = () => {
      try {
        return localStorage.getItem(OFFER_SEEN_KEY) === "1";
      } catch {
        return true; // storage blocked: don't risk showing it on every visit
      }
    };
    if (seen()) return;
    let timer = 0;
    const cancelInteraction = onFirstInteraction(() => {
      timer = window.setTimeout(() => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open || seen()) return;
        dialog.showModal();
        try {
          localStorage.setItem(OFFER_SEEN_KEY, "1");
        } catch {}
      }, 1000);
    });
    return () => {
      cancelInteraction();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div ref={stageRef} className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {/* Parallax sky band for Santa sleigh */}
        <div ref={scrollParallaxRef} className="relative h-[360px] w-full sm:h-[420px]">
          <div ref={pointerParallaxRef} className="relative h-full w-full">
            <svg
              viewBox={VIEWBOX}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path ref={routeRef} d={SKY_ROUTES[0].d} fill="none" />
            </svg>

            <button
              ref={sleighBtnRef}
              type="button"
              onClick={dropGiftFromSleigh}
              aria-label="Santa's sleigh — click to drop a Christmas gift"
              className="hsf-sleigh absolute top-0 left-0 opacity-0"
              style={{ width: "clamp(150px, 16vw, 240px)" }}
            >
              <span ref={sleighArtRef} className="block w-full">
                <Image
                  src="/images/christmas/santa-sleigh.svg"
                  alt=""
                  width={2651}
                  height={792}
                  sizes="240px"
                  priority
                  className="h-auto w-full"
                />
              </span>
            </button>
          </div>
        </div>

        {/* Imperative twinkling stardust sparkles layer */}
        <div
          ref={dustLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        {/* Falling & landed clickable gifts at the bottom of HeroSection */}
        {gifts.map((gift) => (
          <DroppedGiftItem
            key={gift.id}
            gift={gift}
            open={
              openGift?.id === gift.id
                ? { confetti: openGift.confetti, toLeft: gift.landX < openGift.stageWidth / 2 }
                : null
            }
            onOpen={openGiftOffer}
            onExpire={removeGift}
          />
        ))}

        {/* The opened gift's offer card, rising from just above it (same card as the footer gifts). */}
        {(() => {
          const gift = openGift && gifts.find((g) => g.id === openGift.id);
          if (!gift || !openGift.stageWidth) return null;
          const { stageWidth } = openGift;
          const cardWidth = Math.min(410, stageWidth - 24);
          const left = Math.min(
            Math.max(12, gift.landX + gift.size / 2 - cardWidth / 2),
            stageWidth - cardWidth - 12,
          );
          return (
            <div
              className="absolute h-0 max-sm:inset-x-0! max-sm:w-auto!"
              style={{ top: gift.landY, left, width: cardWidth }}
            >
              <GiftDealCard
                key={gift.id}
                gift={CHRISTMAS_FOOTER_GIFTS[(gift.id - 1) % CHRISTMAS_FOOTER_GIFTS.length]}
                palette={GIFT_PALETTES[gift.paletteIndex % GIFT_PALETTES.length]}
                className="gx-deal-l"
                onClose={closeGift}
              />
            </div>
          );
        })()}
      </div>

      <ChristmasOfferModal dialogRef={dialogRef} onClose={closeModal} />
    </>
  );
}
