"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FloatingPathIcons = dynamic(() => import("./floating-path-icons"), {
  ssr: false,
});

export default function DesktopHeroEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setEnabled(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return enabled ? <FloatingPathIcons /> : null;
}
