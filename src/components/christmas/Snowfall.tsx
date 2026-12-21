"use client";

import { useEffect, useRef } from "react";
import { whenIdle } from "@/lib/idle";
import { cn } from "@/lib/utils";

// Flakes are soft blue so they show on white; pass text-white! on dark backgrounds.
// Fixed positions (not random) so the server and client render the same flakes.
const FLAKES = Array.from({ length: 56 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * n) * 10000;
    return x - Math.floor(x);
  };
  // Three depths: small far flakes drift slowly and faintly, near ones are bigger and quicker.
  const depth = r(5.7) < 0.45 ? 0 : r(5.7) < 0.8 ? 1 : 2;
  const spin = Math.round((r(44.4) - 0.5) * 540);
  return {
    shape: r(61.3) < 0.5 ? "#xmas-flake-a" : "#xmas-flake-b",
    // Golden-ratio steps spread flakes evenly across the width; the hash alone clumped them left.
    left: `${(((i * 0.618034 + r(12.9) * 0.012) % 1) * 100).toFixed(1)}%`,
    size: [7, 11, 17][depth] + Math.round(r(78.2) * [3, 4, 6][depth]),
    opacity: ([0.45, 0.7, 0.9][depth] + r(37.7) * 0.1).toFixed(2),
    duration: `${([13, 10, 7.5][depth] + r(4.1) * 4).toFixed(1)}s`,
    delay: `-${(r(93.9) * 16).toFixed(1)}s`,
    drift: `${Math.round((r(21.3) - 0.5) * 120)}px`,
    spin: `${spin}deg`,
    // Seamless mode: a whole number of 60deg turns looks identical to the start (six-armed flake).
    spinSeam: `${Math.round(spin / 60) * 60}deg`,
  };
});

const CSS =
  "@keyframes xmas-fall{from{transform:translate3d(0,-30px,0) rotate(0deg)}" +
  "50%{transform:translate3d(calc(var(--drift) * -.4),calc(var(--xmas-fall,900px) * .5),0) rotate(calc(var(--spin) * .5))}" +
  "to{transform:translate3d(var(--drift),var(--xmas-fall,900px),0) rotate(var(--spin))}}" +
  // Seamless: starts at the top edge and ends exactly one --xmas-fall lower at the same x and a
  // matching angle, so stacked layers hand each flake on to the next with no jump.
  "@keyframes xmas-fall-seam{from{transform:translate3d(0,0,0) rotate(0deg)}" +
  "50%{transform:translate3d(var(--drift),calc(var(--xmas-fall,900px) * .5),0) rotate(calc(var(--spin-seam) * .5))}" +
  "to{transform:translate3d(0,var(--xmas-fall,900px),0) rotate(var(--spin-seam))}}" +
  ".xmas-snowfall>svg.flake{position:absolute;top:0;color:#7fa8e699;filter:drop-shadow(0 0 2px rgb(35 117 224/.25));animation:xmas-fall linear infinite;will-change:transform}" +
  ".xmas-snowfall.seamless>svg.flake{animation-name:xmas-fall-seam}" +
  ".xmas-snowfall.off>svg.flake{animation-play-state:paused}" +
  "@media (prefers-reduced-motion: reduce){.xmas-snowfall{display:none}}";

// One arm of a six-armed crystal: a spine with two pairs of branches. Each flake repeats it 6 times.
const ARM_A = "M0 0V-11M0-4.5l-2.6-2.6M0-4.5l2.6-2.6M0-8l-1.9-1.9M0-8l1.9-1.9";
const ARM_B =
  "M0 0V-11M0-3.5l-1.8-2.4M0-3.5l1.8-2.4M0-6.5l-2.8-2.2M0-6.5l2.8-2.2M0-9.5l-1.2-1.2M0-9.5l1.2-1.2";

function Crystal({ id, arm }: { id: string; arm: string }) {
  return (
    <symbol id={id} viewBox="-12 -12 24 24">
      <g fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d={arm} transform={`rotate(${a})`} />
        ))}
        <circle r={1.2} fill="currentColor" stroke="none" />
      </g>
    </symbol>
  );
}

/** Six-armed snow crystals drifting and turning as they fall. Fills its positioned parent; set
 *  --xmas-fall to the parent's height. */
export default function Snowfall({
  className,
  seamless = false,
}: {
  className?: string;
  /** For stacking layers down a page: each flake leaves the bottom where the next layer's copy enters. */
  seamless?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Off-screen layers (FAQ, footer) kept animating 100+ flakes and used most of the page's idle CPU.
  // Flakes also stay still until the page has loaded, so load isn't competing with the animation.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ready = false;
    let inView = false;
    const update = () => el.classList.toggle("off", !(ready && inView));
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      update();
    });
    io.observe(el);
    const cancelIdle = whenIdle(() => {
      ready = true;
      update();
    });
    return () => {
      io.disconnect();
      cancelIdle();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "xmas-snowfall off pointer-events-none absolute inset-0 overflow-hidden",
        seamless && "seamless",
        className,
      )}
    >
      <style>{CSS}</style>
      <svg width="0" height="0" className="absolute">
        <Crystal id="xmas-flake-a" arm={ARM_A} />
        <Crystal id="xmas-flake-b" arm={ARM_B} />
      </svg>
      {FLAKES.map((f, i) => (
        <svg
          key={i}
          className="flake"
          width={f.size}
          height={f.size}
          style={
            {
              left: f.left,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
              "--drift": f.drift,
              "--spin": f.spin,
              "--spin-seam": f.spinSeam,
            } as React.CSSProperties
          }
        >
          <use href={f.shape} />
        </svg>
      ))}
    </div>
  );
}
