// components/providers/smooth-scroll.tsx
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
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT);

    function startLenis() {
      // Guard against double-init
      if (lenisRef.current) return;

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;
      setLenisInstance(lenis);

      // Integrate with GSAP ScrollTrigger
      lenis.on("scroll", ScrollTrigger.update);

      // Use GSAP ticker for smooth integration (preferred method)
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    }

    function stopLenis() {
      if (lenisRef.current) {
        // Remove GSAP ticker callback
        gsap.ticker.remove((time) => {
          lenisRef.current?.raf(time * 1000);
        });
        // Remove scroll listener
        lenisRef.current.off("scroll", ScrollTrigger.update);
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
