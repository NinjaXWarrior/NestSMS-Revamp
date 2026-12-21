"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import type Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

interface SmoothScrollProps {
  children: ReactNode;
}

const BREAKPOINT = "(min-width: 1024px)";

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT);
    let cancelled = false;
    let starting = false;
    let stopCurrent: (() => void) | null = null;

    async function startLenis() {
      if (starting || stopCurrent) return;
      starting = true;

      const [{ default: LenisConstructor }, gsapModule, scrollTriggerModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      starting = false;
      if (cancelled || !mql.matches) return;

      const gsap = gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new LenisConstructor({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 2,
        // Let inner scroll areas (dropdowns, menus, modals) scroll themselves under the wheel.
        allowNestedScroll: true,
      });

      setLenisInstance(lenis);

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      stopCurrent = () => {
        gsap.ticker.remove(raf);
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        setLenisInstance(null);
        stopCurrent = null;
      };
    }

    function handleChange(e: MediaQueryListEvent | MediaQueryList) {
      if (e.matches) {
        void startLenis();
      } else {
        stopCurrent?.();
      }
    }

    handleChange(mql);

    mql.addEventListener("change", handleChange);

    return () => {
      cancelled = true;
      mql.removeEventListener("change", handleChange);
      stopCurrent?.();
    };
  }, []);

  return <LenisContext.Provider value={lenisInstance}>{children}</LenisContext.Provider>;
}
