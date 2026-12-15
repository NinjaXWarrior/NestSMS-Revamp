"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);

// Paper plane artwork from the Client Area (src/components/PaperPlane.tsx), drawn climbing up-right in 64 x 38.
const PLANE_D =
  "M27,22.2 l-4.8,10.012l8.391-7.115L22.2,32.212V20.4L61.375,1.125L22.2,20.4 l-21-1.9c-0.9-0.3-1.4-1.3-1.1-2.3L60.8,0 c0.9,0.3,1.4,1.3,1.1,2.3L43.8,32.8 c-0.3,0.9-1.3,1.4-2.3,1.1L27,22.2L61.375,1.125L27,22.2z";

// The artwork climbs at about -22deg; this offset makes autoRotate point its nose along the route.
const HEADING_FIX = 22;

// Over the wordmark box (viewBox 1200 x 200, stretched to fit).
const VIEWBOX = "0 0 1200 200";

type Layer = "back" | "front";
type Segment = { d: string; layer: Layer };

// Each route is a chain of segments, each one behind or in front of the letters. A segment ends where
// the next begins, and a layer switch only happens where no letter overlaps it: in the gap between
// "NEST" and "SMS", above the letters, or past either end of the word. Every route enters past the
// left screen edge and leaves heading right, so the exit can be stretched past the screen edge.
const ROUTES: Segment[][] = [
  // Behind "NEST", a loop in the gap, then in front over "SMS" with a wave up and out.
  [
    {
      layer: "back",
      d: "M-330 205C-220 190 -90 150 40 120C170 90 380 40 555 45C635 47 695 90 675 140",
    },
    {
      layer: "front",
      d: "M675 140C655 185 595 160 625 115C665 60 800 90 930 95C1030 100 1090 60 1150 40C1230 12 1300 30 1380 5C1430 -10 1470 -50 1520 -80",
    },
  ],
  // Behind the whole word, glimpsed between and above the letters.
  [
    {
      layer: "back",
      d: "M-330 180C-150 170 50 100 250 110C450 120 500 40 700 50C900 60 1000 130 1150 100C1300 70 1400 30 1530 10",
    },
  ],
  // In front over "NEST" into the gap, behind the first "S" and up over its top, then back down in
  // front of it, crossing its own trail so it reads as a loop around the letter, and out.
  [
    {
      layer: "front",
      d: "M-330 -40C-100 -20 200 40 400 80C520 104 610 120 650 140",
    },
    {
      layer: "back",
      d: "M650 140C700 170 800 170 850 110C880 70 870 10 840 -20",
    },
    {
      layer: "front",
      d: "M840 -20C810 -50 740 -40 730 10C720 70 800 120 900 120C1050 120 1150 60 1250 20C1350 -15 1430 -40 1520 -70",
    },
  ],
];
const MAX_SEGMENTS = Math.max(...ROUTES.map((r) => r.length));
const TRAIL_OPACITY: Record<Layer, string> = { back: "0.35", front: "0.6" };
const FESTIVE_TRAIL_OPACITY: Record<Layer, string> = { back: "0.35", front: "0.65" };
const TRAIL_Z: Record<Layer, string> = { back: "0", front: "3" };

// On a back segment the plane still flies in front while it is outside the letters (clear of the
// fade), and slips behind once its centre reaches the middle of the "N"'s left stroke.
const LETTERS_FROM_X = 35;
const LETTERS_TO_X = 1200;

// Where a path ends and the way it is heading there, used to stretch the exit past the screen edge.
const exitOf = (d: string) => {
  const [px, py, x, y] = d
    .match(/-?\d*\.?\d+/g)!
    .slice(-4)
    .map(Number);
  const len = Math.hypot(x - px, y - py);
  return { x, y, dx: (x - px) / len, dy: (y - py) / len };
};
// One continuous path for the plane: later segments drop their opening move-to.
const join = (ds: string[]) =>
  ds.map((d, i) => (i ? d.replace(/^M[\d. -]+?(?=[A-Z])/, "") : d)).join("");

// The plane is drawn at its largest size and only ever scaled down, so it stays sharp. It starts small,
// far off, and reaches full size as it leaves.
const FAR = 0.35;
const NEAR = 1;

// The next flight starts 1s after the last trail has cleared.
const PAUSE_MS = 1000;
// Centre of the gap between "NEST" and "SMS" in viewBox units. Reverse flights mirror the route
// around it, so layer switches made in the gap stay in the gap.
const GAP_X = 650;
// The paths use absolute M, C and L commands only, so every number pair is an x y point.
const mirror = (d: string) =>
  d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${2 * GAP_X - Number(x)} ${y}`);

/**
 * A paper plane flying a different route over the wordmark each time, sometimes behind the letters,
 * sometimes in front, sometimes both, and each route both ways, repeating while the wordmark is in view.
 */
export default function FooterFlight({ festive = false }: { festive?: boolean }) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const route = routeRef.current;
    const plane = planeRef.current;
    const art = artRef.current;
    if (!root || !route || !plane || !art) return;

    const trailOpacity = festive ? FESTIVE_TRAIL_OPACITY : TRAIL_OPACITY;

    // Lays out one route one way (1 is left to right, -1 right to left) on the plane's path and the
    // trail slots, and returns how to draw and erase it.
    const aim = (dir: 1 | -1, segs: Segment[]) => {
      // The screen can reach further past the wordmark than the route does (wide screens, and the
      // left side, which is nearer the gap); extend the exit in a straight line until the whole
      // plane is off screen.
      const box = root.getBoundingClientRect();
      const unitsPerPx = 1200 / box.width;
      const margin = dir === 1 ? window.innerWidth - box.right : box.left;
      const needX = (dir === 1 ? 1200 : 2 * GAP_X) + (margin + plane.offsetWidth) * unitsPerPx;
      const last = segs[segs.length - 1].d;
      const exit = exitOf(last);
      const t = Math.max(0, (needX - exit.x) / exit.dx);
      const ds = segs.map((s) => s.d);
      if (t) ds[ds.length - 1] = `${last}L${exit.x + exit.dx * t} ${exit.y + exit.dy * t}`;
      const aimed = dir === 1 ? ds : ds.map(mirror);

      route.setAttribute("d", join(aimed));
      // Heading left, autoRotate turns the plane upside down; flipping the artwork rights it.
      art.style.transform = dir === 1 ? "" : "scaleY(-1)";

      // Fill the trail slots in order; unused ones are emptied.
      const masks: SVGPathElement[] = [];
      for (let i = 0; i < MAX_SEGMENTS; i++) {
        const slot = root.querySelector<SVGSVGElement>(`[data-slot="${i}"]`)!;
        const seg = segs[i];
        slot.style.display = seg ? "" : "none";
        if (!seg) continue;
        slot.style.zIndex = TRAIL_Z[seg.layer];
        slot.style.opacity = trailOpacity[seg.layer];
        slot.querySelectorAll("path").forEach((el) => el.setAttribute("d", aimed[i]));
        masks.push(slot.querySelector("mask path")!);
      }
      const lens = masks.map((m) => m.getTotalLength());
      const starts = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0));
      const total = lens.reduce((a, b) => a + b, 0);

      // Each trail piece is one dash as long as itself; offset = length hides it, 0 shows it all.
      masks.forEach((m, i) => gsap.set(m, { strokeDasharray: lens[i] }));

      const draw = (ratio: number) => {
        const done = ratio * total;
        masks.forEach((m, i) =>
          gsap.set(m, {
            strokeDashoffset: lens[i] - Math.min(lens[i], Math.max(0, done - starts[i])),
          }),
        );
        const seg =
          segs[
            Math.max(
              0,
              starts.findLastIndex((s) => s <= done),
            )
          ];
        const { x } = route.getPointAtLength(done);
        const outside = x < LETTERS_FROM_X || x > LETTERS_TO_X;
        gsap.set(plane, { zIndex: seg.layer === "front" || outside ? 3 : 0 });
      };
      // Negative offsets slide each dash off its far end, so the trail clears from its start.
      const erase = (done: number) =>
        masks.forEach((m, i) =>
          gsap.set(m, { strokeDashoffset: -Math.min(lens[i], Math.max(0, done - starts[i])) }),
        );
      return { total, draw, erase };
    };

    // Reduced motion: the finished picture, the trail drawn and the plane already gone.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      aim(1, ROUTES[0]).draw(1);
      return;
    }

    // Flight count. Routes cycle in order and the direction flips every flight and again every full
    // cycle, so every route is flown both ways before the sequence repeats.
    let n = 0;
    let flight: gsap.core.Timeline | undefined;
    let timer = 0;
    let visible = false;
    // A flight is due but waits until the wordmark is in view, so nothing runs off screen.
    let waiting = true;

    const fly = () => {
      const dir = (n + Math.floor(n / ROUTES.length)) % 2 ? -1 : 1;
      const { total, draw, erase } = aim(dir, ROUTES[n % ROUTES.length]);
      draw(0);
      gsap.set(plane, { opacity: 0, scale: FAR });

      flight = gsap.timeline({
        onComplete() {
          n++;
          timer = window.setTimeout(() => (visible ? fly() : (waiting = true)), PAUSE_MS);
        },
      });
      flight.to(plane, {
        duration: 4.8,
        ease: "power1.inOut",
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.5],
          autoRotate: HEADING_FIX * dir,
        },
        scale: NEAR,
        keyframes: [
          { opacity: 1, duration: 0.6 },
          { opacity: 1, duration: 4.2 },
        ],
        // Same tween drives the trail, so it never runs ahead of the plane.
        onUpdate() {
          draw(this.ratio);
        },
      });

      // Once the plane has gone, rub the trail out from the start to the exit, easing in and out.
      const rub = { done: 0 };
      flight.to(
        rub,
        {
          done: total,
          duration: 5,
          ease: "sine.inOut",
          onUpdate() {
            erase(rub.done);
          },
        },
        "+=1.2",
      );
    };

    aim(1, ROUTES[0]).draw(0);
    // Flights start only once the visitor has scrolled the wordmark fully into view.
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio >= 0.95;
        if (visible && waiting) {
          waiting = false;
          timer = window.setTimeout(fly, 300);
        }
      },
      { threshold: 0.95 },
    );
    io.observe(root);

    return () => {
      io.disconnect();
      clearTimeout(timer);
      flight?.kill();
    };
  }, [festive]);

  return (
    <div ref={rootRef} className="relative h-full" aria-hidden="true">
      {/* The whole route, unseen, for the plane to follow; the trails are drawn below. */}
      <svg viewBox={VIEWBOX} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path ref={routeRef} d={join(ROUTES[0].map((s) => s.d))} fill="none" />
      </svg>
      {/* One slot per segment; each is placed behind or in front of the letters when a flight starts. */}
      {Array.from({ length: MAX_SEGMENTS }, (_, i) => (
        <Trail
          key={i}
          slot={i}
          d={ROUTES[0][i]?.d ?? ""}
          maskId={id + "trail" + i}
          festive={festive}
        />
      ))}
      <div
        ref={planeRef}
        className="absolute top-0 left-0 opacity-0"
        style={{ width: "clamp(48px, 6.5%, 104px)" }}
      >
        <svg
          ref={artRef}
          viewBox="0 0 64 38"
          fill="none"
          className={
            festive ? "h-auto w-full drop-shadow-[0_2px_6px_rgba(179,18,27,0.28)]" : "h-auto w-full"
          }
        >
          <g transform="translate(1, 2)">
            <path
              d={PLANE_D}
              className={festive ? undefined : "stroke-primary"}
              stroke={festive ? "#c8202a" : undefined}
              fill={festive ? "rgba(255, 207, 107, 0.28)" : undefined}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

/** A dotted trail revealed by a mask that draws in, so the dots stay still and appear as the plane passes. */
function Trail({
  slot,
  d,
  maskId,
  festive,
}: {
  slot: number;
  d: string;
  maskId: string;
  festive: boolean;
}) {
  return (
    <svg
      data-slot={slot}
      viewBox={VIEWBOX}
      preserveAspectRatio="none"
      fill="none"
      className="absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        {/* Mask area covers the exit past the screen edge; the default stops 10% beyond the viewBox. */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x={-200} y={-400} width={2000} height={800}>
          <path d={d} stroke="white" strokeWidth={12} strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d={d}
        stroke={festive ? "#d97706" : "#2375e0"}
        strokeWidth={2}
        strokeDasharray="6 8"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
