"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Floating scroll-to-top button.
 * Appears at the bottom-right after the user scrolls past 500 px,
 * smoothly scrolls back to the top when clicked.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      className={[
        "z fixed right-6 bottom-6 z-999 flex items-center justify-center bg-black",
        "flex size-12 items-center justify-center rounded-full text-center sm:size-14",
        "bg-black text-white shadow-lg",
        "transition-all duration-300",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      ].join(" ")}
    >
      <ArrowUp className="size-5 lg:size-6" aria-hidden="true" />
    </button>
  );
}
