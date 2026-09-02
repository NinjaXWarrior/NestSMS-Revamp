"use client";

import { useEffect, useState } from "react";

const DESKTOP_QUERY = "(min-width: 1024px)";

export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);

    mql.addEventListener("change", handler);

    // Defer initial state update to the next frame to avoid hydration mismatch
    const rafId = requestAnimationFrame(() => {
      setIsDesktop(mql.matches);
      setMounted(true);
    });

    return () => {
      cancelAnimationFrame(rafId);
      mql.removeEventListener("change", handler);
    };
  }, []);

  return { isDesktop, mounted };
}
