"use client";

import { useEffect, useRef, useState } from "react";
import { SnowCappedLogo, type SnowCappedLogoApi } from "@/components/ui/snow-capped-logo";

type Layout = { src: string; left: number; top: number; width: number; height: number };

// The snow engine sizes the logo to LOGO_SIZE of its box height and caps its width at 62% of the
// box, so the box is made wide and tall enough for the letters to come out at exactly their size.
const LOGO_SIZE = 0.8;
const RISE_MS = 2200; // the footer's letters finish rising in about 2s

/** Snow settling on the footer's giant wordmark. Clicking a letter knocks it off. Render inside
 *  BeamWordmarkFooter's `wordmarkOverlay`; it reads the letters from the DOM. */
export default function WordmarkSnow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const api = useRef<SnowCappedLogoApi | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);

  useEffect(() => {
    const over = rootRef.current?.parentElement;
    const inner = over?.closest(".bwf-word")?.querySelector<HTMLElement>(".bwf-word-in");
    if (!over || !inner) return;

    // Draw the letters, at the spots the page put them, into an image the snow engine can scan.
    const build = () => {
      const fontSize = parseFloat(inner.style.fontSize);
      const ir = inner.getBoundingClientRect();
      if (!fontSize || !ir.width) return;
      const cs = getComputedStyle(inner);
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(ir.width);
      canvas.height = Math.ceil(fontSize);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.font = `${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
      const m = ctx.measureText("N");
      // line-height is 1, so the baseline sits half the leftover space below the ascent.
      const baseline =
        (fontSize - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 +
        m.fontBoundingBoxAscent;
      inner.querySelectorAll<HTMLElement>(".bwf-l").forEach((l) => {
        ctx.fillText(l.textContent ?? "", l.getBoundingClientRect().left - ir.left, baseline);
      });
      const or = over.getBoundingClientRect();
      const width = canvas.width / 0.6;
      const height = canvas.height / LOGO_SIZE;
      setLayout({
        src: canvas.toDataURL(),
        width,
        height,
        left: ir.left - or.left + canvas.width / 2 - width / 2,
        top: ir.top - or.top - (height - canvas.height),
      });
    };

    let timer = 0;
    const later = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, ms);
    };
    // Wait for the letters to rise in the first time the footer shows; rebuild after resizes.
    const seen = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      seen.disconnect();
      later(RISE_MS);
    });
    seen.observe(inner);
    let first = true;
    const resize = new ResizeObserver(() => {
      if (first) return void (first = false);
      later(300);
    });
    resize.observe(inner);
    const shake = () => api.current?.shake();
    inner.addEventListener("click", shake);
    inner.style.cursor = "pointer";
    return () => {
      window.clearTimeout(timer);
      seen.disconnect();
      resize.disconnect();
      inner.removeEventListener("click", shake);
      inner.style.cursor = "";
    };
  }, []);

  return (
    // z-index 3 puts the snow in front of the letters.
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
      {layout && (
        <div
          className="absolute"
          style={{
            left: layout.left,
            top: layout.top,
            width: layout.width,
            height: layout.height,
          }}
        >
          <SnowCappedLogo
            key={layout.src}
            src={layout.src}
            alt=""
            hideLogo
            interactive={false}
            ground={false}
            intensity={0}
            logoSize={LOGO_SIZE}
            logoBase={1}
            maxDepth={0.07}
            initial={0.5}
            rate={0.12}
            snowLight="rgb(240 245 252)"
            snowShade="rgb(150 176 224)"
            apiRef={api}
          />
        </div>
      )}
    </div>
  );
}
