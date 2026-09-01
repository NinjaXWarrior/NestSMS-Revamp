// components/providers/smooth-scroll.tsx
"use client";

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

interface SmoothScrollProps {
  children: ReactNode;
}

const BREAKPOINT = "(min-width: 1024px)";

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT);

    function startLenis() {
      // Guard against double-init
      if (lenisRef.current) return;

      const lenis = new Lenis({
        duration: 0.8,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      });

      lenisRef.current = lenis;
      setLenisInstance(lenis);

      function raf(time: number) {
        lenis.raf(time);
        rafIdRef.current = requestAnimationFrame(raf);
      }

      rafIdRef.current = requestAnimationFrame(raf);
    }

    function stopLenis() {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      setLenisInstance(null);
    }

    function handleChange(e: MediaQueryListEvent | MediaQueryList) {
      if (e.matches) {
        startLenis();
      } else {
        stopLenis();
      }
    }

    // Initial check
    handleChange(mql);

    mql.addEventListener("change", handleChange);

    return () => {
      mql.removeEventListener("change", handleChange);
      stopLenis();
    };
  }, []);

  return <LenisContext.Provider value={lenisInstance}>{children}</LenisContext.Provider>;
}
