"use client";

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
  const rafRef = useRef<((time: number) => void) | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT);

    function startLenis() {
      if (lenisRef.current) return;

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;
      setLenisInstance(lenis);

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        lenis.raf(time * 1000);
      };

      rafRef.current = raf;
      gsap.ticker.add(raf);

      gsap.ticker.lagSmoothing(0);
    }

    function stopLenis() {
      const lenis = lenisRef.current;

      if (!lenis) return;

      if (rafRef.current) {
        gsap.ticker.remove(rafRef.current);
        rafRef.current = null;
      }

      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();

      lenisRef.current = null;
      setLenisInstance(null);
    }

    function handleChange(e: MediaQueryListEvent | MediaQueryList) {
      if (e.matches) {
        startLenis();
      } else {
        stopLenis();
      }
    }

    handleChange(mql);

    mql.addEventListener("change", handleChange);

    return () => {
      mql.removeEventListener("change", handleChange);
      stopLenis();
    };
  }, []);

  return <LenisContext.Provider value={lenisInstance}>{children}</LenisContext.Provider>;
}
