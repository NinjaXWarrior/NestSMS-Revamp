"use client";

import { useEffect, useState, type RefObject } from "react";

export function useInViewTrigger<T extends HTMLElement>(
  ref: RefObject<T | null>,
  threshold = 1.5,
  rootMargin = "0px 0px -1% 0px",
  enabled = true,
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, enabled, inView, threshold, rootMargin]);

  return inView;
}
