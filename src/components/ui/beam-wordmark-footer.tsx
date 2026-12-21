"use client";

/**
 * Beam Wordmark Footer, adapted from "Light Beam Footer with Giant Wordmark" by
 * kedhareswer on 21st.dev (https://21st.dev/@kedhareswer/components/beam-wordmark-footer).
 *
 * A light closing section with a soft glow that follows the pointer and the brand set
 * as a giant, bottom-cropped wordmark. Changes from the original: light theme, no light
 * beam, the upper content passed in as children, a `bottom` slot, no demo defaults or credits.
 */
import * as React from "react";

// #region layout and easing maths
const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);

/** "#3d6bff" / "#36f" → "61, 107, 255". Anything unparseable falls back. */
const hexToRgb = (hex: string, fallback: string = "61, 107, 255"): string => {
  const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec((hex || "").trim());
  if (!m) return fallback;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const n = parseInt(h, 16);

  return ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255);
};

/** Font size (px) that makes a word measured at 100px span `target` px, capped at `cap`. */
const fitSize = (measuredAt100: number, target: number, cap: number): number => {
  if (!(measuredAt100 > 0) || !(target > 0)) return 0;

  const size = (100 * target) / measuredAt100;
  return cap > 0 ? Math.min(size, cap) : size;
};

/** Frame-rate independent ease toward a target: `k` is the fraction closed per 1/60s. */
const approach = (from: number, to: number, k: number, dt: number): number =>
  to + (from - to) * Math.pow(1 - clamp(k, 0, 1), clamp(dt, 0, 0.1) * 60);

/** Baseline position in a `line-height: 1` box, as a fraction of the font size. */
const baselineAt = (ascent: number, descent: number): number => {
  if (!(ascent > 0) || !(descent >= 0)) return 0.8;
  return clamp(((100 - ascent - descent) / 2 + ascent) / 100, 0.5, 1.2);
};

/** Visible wordmark height: down to the baseline, plus `cut` em below it. */
const wordHeight = (fontSize: number, baseline: number, cut: number): number =>
  Math.max(0, fontSize * (baseline + clamp(Number.isFinite(cut) ? cut : 0, -0.4, 0.4)));

// #endregion
export type BeamWordmarkFooterProps = {
  /** What the giant wordmark spells. */
  wordmark: string;
  /** Everything above the bottom row: brand, links, social proof. */
  children: React.ReactNode;
  /** A row between the columns and the wordmark (legal links etc.). */
  bottom?: React.ReactNode;
  /** Decoration aligned to the wordmark box; it does not catch the pointer. Layers inside can sit
   * behind the letters (z-index 0) or in front of them (z-index 3). */
  wordmarkOverlay?: React.ReactNode;
  /** Layer rendered behind the wordmark inside the stage (e.g. snowfall). */
  wordmarkBackdrop?: React.ReactNode;
  /** Layer rendered above the wordmark outside `.bwf-word-box` overflow clipping (e.g. snow hills, gifts). */
  wordmarkForeground?: React.ReactNode;
  /** Extra classes on the `.bwf-stage` wrapper around `.bwf-word` (e.g. bottom padding for foreground art). */
  wordmarkStageClassName?: string;
  /** Hide the bottom gradient fade over the wordmark when foreground art sits across the bottom. */
  hideBottomFade?: boolean;
  /** Where the bottom edge cuts the wordmark, in em below its baseline. */
  cut?: number;
  background?: string;
  /** Optional CSS `background` value overriding the default light gradient. */
  backgroundStyle?: string;
  /** Optional CSS `background` value overriding the top accent rule gradient. */
  ruleStyle?: string;
  ink?: string;
  muted?: string;
  /** The pointer glow and the wordmark's lit edge. */
  accent?: string;
  wordTop?: string;
  wordFoot?: string;
  wordWeight?: number;
  className?: string;
};

/** Baseline of the wordmark's actual font, read off a canvas. */
const measureBaseline = (family: string, weight: number, text: string): number => {
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return 0.8;
    ctx.font = weight + " 100px " + family;
    const m = ctx.measureText(text);
    return baselineAt(m.fontBoundingBoxAscent, m.fontBoundingBoxDescent);
  } catch {
    return 0.8;
  }
};
// One scoped stylesheet; every rule sits under .bwf.
const CSS =
  ".bwf{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;background:var(--bwf-bg-img);color:var(--bwf-ink);font-family:var(--font-sans),ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;touch-action:pan-y}" +
  ".bwf svg{max-width:none;display:block}" +
  ".bwf-rule{position:absolute;left:0;right:0;top:0;height:2px;z-index:3;background:var(--bwf-rule-bg)}" +
  ".bwf-sky{position:absolute;inset:0;z-index:0;pointer-events:none}" +
  ".bwf-wash{position:absolute;inset:0;background:radial-gradient(90% 70% at 0% 0%,rgba(var(--bwf-acc),.10),transparent 60%),radial-gradient(70% 60% at 100% 0%,rgba(var(--bwf-acc),.07),transparent 60%)}" +
  ".bwf-glow{position:absolute;inset:0;opacity:var(--bwf-g);background:radial-gradient(circle 24cqw at var(--bwf-px) var(--bwf-py),rgba(var(--bwf-acc),.08),transparent 70%)}" +
  ".bwf-inner{position:relative;z-index:2;box-sizing:border-box;padding-top:clamp(40px,5cqw,72px)}" +
  ".bwf-bottom{position:relative;z-index:2;box-sizing:border-box}" +
  ".bwf-stage{position:relative}" +
  ".bwf-word{position:relative;z-index:1;margin-top:clamp(20px,4cqw,56px)}" +
  ".bwf-word-box{position:relative;z-index:1;box-sizing:border-box;height:100%;overflow:hidden}" +
  ".bwf-word-in{display:inline-flex;white-space:nowrap;font-family:var(--font-bricolage),var(--font-sans),sans-serif;font-weight:var(--bwf-ww);line-height:1;letter-spacing:-.045em;user-select:none;-webkit-user-select:none}" +
  ".bwf-lw{display:inline-block;translate:0 0;transition:translate 1.25s cubic-bezier(.16,.84,.2,1) var(--bwf-d,0ms)}" +
  ".bwf[data-in='false'] .bwf-lw{translate:0 85%}" +
  ".bwf-l{display:inline-block;color:transparent;-webkit-background-clip:text;background-clip:text;background-repeat:no-repeat;background-size:var(--bwf-rw) var(--bwf-rh);background-position:calc(var(--bwf-x) * -1) calc(var(--bwf-y) * -1);" +
  "background-image:radial-gradient(circle 22cqw at var(--bwf-px) var(--bwf-py),rgba(var(--bwf-lit),calc(var(--bwf-g) * .3)),transparent 70%)," +
  "linear-gradient(180deg,var(--bwf-wt) var(--bwf-top),var(--bwf-wf) var(--bwf-bot));" +
  "}" +
  ".bwf-over{position:absolute;inset:0;pointer-events:none}" +
  ".bwf-foot{position:absolute;left:0;right:0;bottom:0;height:60%;z-index:2;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(var(--bwf-bg-rgb),.7) 50%,var(--bwf-bg))}" +
  "@media (prefers-reduced-motion: reduce){.bwf .bwf-lw,.bwf .bwf-l{transition:none!important;animation:none!important}.bwf[data-in='false'] .bwf-lw{translate:none}}";

export default function BeamWordmarkFooter({
  wordmark,
  children,
  bottom,
  wordmarkOverlay,
  wordmarkBackdrop,
  wordmarkForeground,
  wordmarkStageClassName = "",
  hideBottomFade = false,
  cut = 0.14,
  background = "#f4f8ff",
  backgroundStyle = "linear-gradient(180deg,#ffffff 0%,#f4f8ff 100%)",
  ruleStyle = "linear-gradient(90deg,rgb(var(--bwf-acc-ink)),rgb(var(--bwf-acc)),#4a94ec,rgb(var(--bwf-acc)),rgb(var(--bwf-acc-ink)))",
  ink = "#0f172a",
  muted = "#475569",
  accent = "#2375e0",
  wordTop = "#4a94ec",
  wordFoot = "#dce8fb",
  wordWeight = 800,
  className = "",
}: BeamWordmarkFooterProps) {
  const letters = React.useMemo(() => Array.from(wordmark), [wordmark]);

  const rootRef = React.useRef<HTMLElement>(null);
  const wordRef = React.useRef<HTMLDivElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);

  const [size, setSize] = React.useState(0);

  const [base, setBase] = React.useState(0.8);

  const [seen, setSeen] = React.useState(false);

  // Pointer state lives in a ref and reaches the page as CSS variables, so the glow never re-renders React.
  const ptr = React.useRef({ x: 0, y: 0, inside: false });

  // Fit the wordmark to the column width, then tell every letter where it sits
  // inside the section so its slice of the glow lines up with the backdrop.
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const box = wordRef.current;
    const inner = innerRef.current;
    if (!root || !box || !inner) return;
    let frame = 0;
    const place = () => {
      const r = root.getBoundingClientRect();
      root.style.setProperty("--bwf-rw", r.width + "px");
      root.style.setProperty("--bwf-rh", r.height + "px");
      const spans = [...inner.querySelectorAll<HTMLElement>(".bwf-l")];
      // Read every position before writing any style: interleaving them forced a full layout per letter.
      const spots = spans.map((s) => {
        let x = 0;
        let y = 0;
        let el: HTMLElement | null = s;
        while (el && el !== root) {
          x += el.offsetLeft;
          y += el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }
        return [x, y];
      });
      spans.forEach((s, i) => {
        s.style.setProperty("--bwf-x", spots[i][0] + "px");
        s.style.setProperty("--bwf-y", spots[i][1] + "px");
      });
      const top = spots[0]?.[1] ?? 0;
      root.style.setProperty("--bwf-top", top + "px");
      root.style.setProperty(
        "--bwf-bot",
        top + (parseFloat(inner.style.fontSize) || 0) * 0.92 + "px",
      );
    };
    const fit = () => {
      const wb = inner.parentElement ?? box;
      const pad = parseFloat(getComputedStyle(wb).paddingLeft) || 0;
      const target = wb.clientWidth - pad * 2;
      inner.style.fontSize = "100px";
      const measured = inner.offsetWidth;
      setBase(measureBaseline(getComputedStyle(inner).fontFamily, wordWeight, wordmark));
      const next = fitSize(measured, target, target * 0.42);
      inner.style.fontSize = next + "px";
      setSize(next);
      place();
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    const ro = new ResizeObserver(schedule);
    let alive = true;
    // Fitting forces several page layouts; the footer starts far below the fold, so wait until it is
    // within a screen of the viewport instead of doing it while the page loads (Total Blocking Time).
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        ro.observe(root); // its first callback runs the initial fit
        document.fonts?.ready.then(() => alive && schedule());
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(root);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      near.disconnect();
      ro.disconnect();
    };
  }, [wordmark, wordWeight]);

  // Raise the wordmark once, the first time the footer is on screen; the glow animates only while it is.
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.12 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const set = (px: number, py: number, g: number) => {
      root.style.setProperty("--bwf-px", px.toFixed(1) + "px");
      root.style.setProperty("--bwf-py", py.toFixed(1) + "px");
      root.style.setProperty("--bwf-g", g.toFixed(3));
    };
    if (reduced || !visible) {
      // No easing loop; the glow still answers the pointer, because it only moves when you do.
      const p = ptr.current;
      set(p.x, p.y, p.inside ? 1 : 0);
      if (!reduced) return;
      const onMove = () => set(ptr.current.x, ptr.current.y, ptr.current.inside ? 1 : 0);
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onMove);
      return () => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onMove);
      };
    }
    let raf = 0;
    let last = performance.now();
    let px = ptr.current.x;
    let py = ptr.current.y;
    let g = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const p = ptr.current;
      px = approach(px, p.x, 0.16, dt);
      py = approach(py, p.y, 0.16, dt);
      g = approach(g, p.inside ? 1 : 0, 0.06, dt);
      set(px, py, g);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, visible]);

  const onPointer = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = ptr.current;
    p.x = e.clientX - r.left;
    p.y = e.clientY - r.top;
    p.inside = e.type !== "pointerleave";
  };

  const vars = {
    "--bwf-bg": background,
    "--bwf-bg-img": backgroundStyle,
    "--bwf-rule-bg": ruleStyle,
    "--bwf-bg-rgb": hexToRgb(background, "255, 255, 255"),
    "--bwf-ink": ink,
    "--bwf-ink-rgb": hexToRgb(ink, "15, 23, 42"),
    "--bwf-muted": muted,
    "--bwf-line-c": "#e2e8f0",
    "--bwf-acc-ink": "3, 105, 161",
    "--bwf-acc": hexToRgb(accent),
    "--bwf-lit": hexToRgb(accent),
    "--bwf-wt": wordTop,
    "--bwf-wf": wordFoot,
    "--bwf-ww": String(wordWeight),
    "--bwf-px": "50%",
    "--bwf-py": "50%",
    "--bwf-g": "0",
    "--bwf-top": "0px",
    "--bwf-bot": "100%",
  } as React.CSSProperties;

  return (
    <footer
      ref={rootRef}
      aria-label="Site footer"
      className={"bwf " + className}
      style={vars}
      data-in={seen || reduced ? "true" : "false"}
      onPointerMove={onPointer}
      onPointerEnter={onPointer}
      onPointerLeave={onPointer}
    >
      <style>{CSS}</style>
      <div className="bwf-rule" aria-hidden="true" />
      <div className="bwf-sky" aria-hidden="true">
        <div className="bwf-wash" />
        <div className="bwf-glow" />
      </div>
      <div className="bwf-inner container">{children}</div>
      {bottom && <div className="bwf-bottom container">{bottom}</div>}
      <div className={"bwf-stage " + wordmarkStageClassName}>
        {wordmarkBackdrop}
        <div
          ref={wordRef}
          className="bwf-word"
          style={{
            height: size ? wordHeight(size, base, cut) : "calc(" + (0.8 + cut) * 26 + "cqw)",
          }}
        >
          <div className="bwf-word-box container">
            <div ref={innerRef} className="bwf-word-in" aria-hidden="true">
              {letters.map((ch, i) => (
                <span
                  key={i}
                  className="bwf-lw"
                  style={{ "--bwf-d": 260 + i * 75 + "ms" } as React.CSSProperties}
                >
                  <span className="bwf-l">{ch === " " ? "\u00a0" : ch}</span>
                </span>
              ))}
            </div>
          </div>
          {!hideBottomFade && <div className="bwf-foot" aria-hidden="true" />}
          {wordmarkOverlay && <div className="bwf-over container">{wordmarkOverlay}</div>}
        </div>
        {wordmarkForeground}
      </div>
    </footer>
  );
}
