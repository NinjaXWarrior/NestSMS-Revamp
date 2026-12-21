// Holds non-essential work (Christmas effects, chat widget) until the page has finished loading, so it doesn't slow the
// first paint or keep the screen changing while it loads (Speed Index, Total Blocking Time).

const INTERACTION_EVENTS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"];

/** Runs `cb` once the page has loaded and the browser is idle. Returns a cancel function. */
export function whenIdle(cb: () => void): () => void {
  let idleId = 0;
  let timerId = 0;
  const schedule = () => {
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(cb, { timeout: 2000 });
    else timerId = setTimeout(cb, 200) as unknown as number; // Safari has no requestIdleCallback
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    window.removeEventListener("load", schedule);
    if (idleId) window.cancelIdleCallback(idleId);
    clearTimeout(timerId);
  };
}

/** Runs `cb` once, on the visitor's first scroll, tap, key press or mouse move. Returns a cancel function. */
export function onFirstInteraction(cb: () => void): () => void {
  const fire = () => {
    cancel();
    cb();
  };
  const cancel = () => INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, fire));
  INTERACTION_EVENTS.forEach((e) => window.addEventListener(e, fire, { passive: true }));
  return cancel;
}
