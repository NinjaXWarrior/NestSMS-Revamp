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

// Over the wordmark box (viewBox 1200 x 200, stretched to fit). The route is split in the gap
// between "NEST" and "SMS": the first half runs behind the letters, the second in front, ending in a
// gentle wave that swoops up and out past the screen edge at any width (the footer clips it there).
const VIEWBOX = "0 0 1200 200";
// Enters from the bottom-left corner past the screen edge at any width, climbing to meet the "N" at
// mid-height, then runs behind the letters to the gap.
const BACK = "M-330 205C-220 190 -90 150 40 120C170 90 380 40 555 45C635 47 695 90 675 140";
// The plane flies in front while it is left of the letters (clear of the fade), and slips behind once
// its centre reaches the middle of the "N"'s left stroke, which hides the switch.
const BEHIND_FROM_X = 35;
const FRONT =
  "M675 140C655 185 595 160 625 115C665 60 800 90 930 95C1030 100 1090 60 1150 40C1230 12 1300 30 1380 5C1430 -10 1470 -50 1520 -80";
// Where FRONT ends and the way it is heading there, used to stretch the exit past the screen edge.
const EXIT = { x: 1520, y: -80, dx: 0.857, dy: -0.514 };
const routeFrom = (front: string) => BACK + front.replace(/^M[\d. ]+/, "");

// The plane is drawn at its largest size and only ever scaled down, so it stays sharp. It starts small,
// far behind the letters, and reaches full size as it leaves.
const FAR = 0.35;
const NEAR = 1;

// Flights alternate direction; the next one starts as soon as the last trail has cleared.
const PAUSE_MS = 0;
// Centre of the gap between "NEST" and "SMS" in viewBox units. Reverse flights mirror the route
// around it, so the plane still crosses in front of the letters inside the gap.
const GAP_X = 650;
// The paths use absolute M and C commands only, so every number pair is an x y point.
const mirror = (d: string) =>
  d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${2 * GAP_X - Number(x)} ${y}`);

/**
 * A paper plane that rises from behind "NEST", loops through the gap and flies out over "SMS", then
 * the mirror image of that flight, repeating while the wordmark is in view.
 */
export default function FooterFlight() {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const backRef = useRef<SVGPathElement>(null);
  const frontRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const route = routeRef.current;
    const back = backRef.current;
    const front = frontRef.current;
    const plane = planeRef.current;
    const art = artRef.current;
    if (!root || !route || !back || !front || !plane || !art) return;

    // Points the route, both trails and the plane one way: 1 is left to right, -1 right to left.
    const aim = (dir: 1 | -1) => {
      const set = (part: string, d: string) =>
        root
          .querySelectorAll(`[data-part="${part}"]`)
          .forEach((el) => el.setAttribute("d", dir === 1 ? d : mirror(d)));
      // The screen can reach further past the wordmark than the route does (wide screens, and the
      // left side, which is nearer the gap); extend the exit in a straight line until the whole
      // plane is off screen.
      const box = root.getBoundingClientRect();
      const unitsPerPx = 1200 / box.width;
      const margin = dir === 1 ? window.innerWidth - box.right : box.left;
      const needX = (dir === 1 ? 1200 : 2 * GAP_X) + (margin + plane.offsetWidth) * unitsPerPx;
      const t = Math.max(0, (needX - EXIT.x) / EXIT.dx);
      const exitD = t ? `${FRONT}L${EXIT.x + EXIT.dx * t} ${EXIT.y + EXIT.dy * t}` : FRONT;
      set("route", routeFrom(exitD));
      set("back", BACK);
      set("front", exitD);
      // Heading left, autoRotate turns the plane upside down; flipping the artwork rights it.
      art.style.transform = dir === 1 ? "" : "scaleY(-1)";

      const backLen = back.getTotalLength();
      const frontLen = front.getTotalLength();
      // Route length at which the plane reaches the first letter it passes behind.
      const edge = dir === 1 ? BEHIND_FROM_X : 2 * GAP_X - BEHIND_FROM_X;
      let behindFrom = 0;
      while (behindFrom < backLen && dir * route.getPointAtLength(behindFrom).x < dir * edge)
        behindFrom += 2;

      // Each trail piece is one dash as long as itself; offset = length hides it, 0 shows it all.
      gsap.set(front, { strokeDasharray: frontLen });
      gsap.set(back, { strokeDasharray: backLen });

      const draw = (ratio: number) => {
        const done = ratio * (backLen + frontLen);
        gsap.set(back, { strokeDashoffset: backLen - Math.min(done, backLen) });
        gsap.set(front, { strokeDashoffset: frontLen - Math.max(0, done - backLen) });
        // Cross in front of the letters while in the gap, where nothing overlaps it.
        gsap.set(plane, { zIndex: done < behindFrom || done > backLen ? 3 : 0 });
      };
      return { backLen, frontLen, draw };
    };

    // Reduced motion: the finished picture, the trail drawn and the plane already gone.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      aim(1).draw(1);
      return;
    }

    let dir: 1 | -1 = 1;
    let flight: gsap.core.Timeline | undefined;
    let timer = 0;
    let visible = false;
    // A flight is due but waits until the wordmark is in view, so nothing runs off screen.
    let waiting = true;

    const fly = () => {
      const { backLen, frontLen, draw } = aim(dir);
      draw(0);
      gsap.set(plane, { opacity: 0, scale: FAR });

      flight = gsap.timeline({
        onComplete() {
          dir = dir === 1 ? -1 : 1;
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
      const erase = { done: 0 };
      flight.to(
        erase,
        {
          done: backLen + frontLen,
          duration: 5,
          ease: "sine.inOut",
          onUpdate() {
            // Negative offsets slide each dash off its far end, so the trail clears from its start.
            gsap.set(back, { strokeDashoffset: -Math.min(erase.done, backLen) });
            gsap.set(front, { strokeDashoffset: -Math.max(0, erase.done - backLen) });
          },
        },
        "+=1.2",
      );
    };

    aim(1).draw(0);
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
  }, []);

  return (
    <div ref={rootRef} className="relative h-full" aria-hidden="true">
      {/* The whole route, unseen, for the plane to follow; the trails are drawn below. */}
      <svg viewBox={VIEWBOX} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path ref={routeRef} data-part="route" d={routeFrom(FRONT)} fill="none" />
      </svg>
      {/* Behind the letters, which hide it wherever they overlap. */}
      <Trail
        part="back"
        d={BACK}
        maskRef={backRef}
        maskId={id + "back"}
        className="z-0 opacity-35"
      />
      <Trail
        part="front"
        d={FRONT}
        maskRef={frontRef}
        maskId={id + "front"}
        className="z-3 opacity-60"
      />
      <div
        ref={planeRef}
        className="absolute top-0 left-0 opacity-0"
        style={{ width: "clamp(48px, 6.5%, 104px)" }}
      >
        <svg ref={artRef} viewBox="0 0 64 38" fill="none" className="h-auto w-full">
          <g transform="translate(1, 2)">
            <path d={PLANE_D} className="stroke-primary" strokeWidth={2} strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/** A dotted trail revealed by a mask that draws in, so the dots stay still and appear as the plane passes. */
function Trail({
  part,
  d,
  maskRef,
  maskId,
  className,
}: {
  part: string;
  d: string;
  maskRef: React.Ref<SVGPathElement>;
  maskId: string;
  className: string;
}) {
  return (
    <svg
      viewBox={VIEWBOX}
      preserveAspectRatio="none"
      fill="none"
      className={"absolute inset-0 h-full w-full overflow-visible " + className}
    >
      <defs>
        {/* Mask area covers the exit past the screen edge; the default stops 10% beyond the viewBox. */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x={-200} y={-400} width={2000} height={800}>
          <path
            ref={maskRef}
            data-part={part}
            d={d}
            stroke="white"
            strokeWidth={12}
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <path
        data-part={part}
        d={d}
        stroke="#2375e0"
        strokeWidth={2}
        strokeDasharray="6 8"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
