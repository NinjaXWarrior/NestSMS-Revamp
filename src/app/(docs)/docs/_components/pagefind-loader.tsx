"use client";

import { useEffect } from "react";

export function PagefindLoader() {
  useEffect(() => {
    // Load Pagefind script after build
    const script = document.createElement("script");
    script.src = "/_pagefind/pagefind.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
}
