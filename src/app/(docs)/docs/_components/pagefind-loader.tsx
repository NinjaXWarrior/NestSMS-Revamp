"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    pagefind?: {
      init?: () => Promise<void>;
      search: (query: string) => Promise<{
        results: Array<{
          data: () => Promise<unknown>;
        }>;
      }>;
    };
    pagefindLoaded?: boolean;
  }
}

export function PagefindLoader() {
  useEffect(() => {
    // Check if already loaded
    if (window.pagefindLoaded) {
      return;
    }

    // Load Pagefind script
    const script = document.createElement("script");
    script.src = "/_pagefind/pagefind.js";
    script.type = "text/javascript";
    script.defer = false; // Load synchronously for reliability

    script.onload = async () => {
      console.log("Pagefind script loaded");

      // Wait a bit for pagefind to be available on window
      await new Promise(resolve => setTimeout(resolve, 100));

      if (window.pagefind) {
        // Only call init if it exists (older versions might not have it)
        if (typeof window.pagefind.init === "function") {
          try {
            await window.pagefind.init();
            console.log("Pagefind initialized successfully");
          } catch (error) {
            console.error("Failed to initialize Pagefind:", error);
          }
        } else {
          console.log("Pagefind ready (no init method)");
        }
        window.pagefindLoaded = true;
      } else {
        console.error("Pagefind not found on window after script load");
      }
    };

    script.onerror = error => {
      console.error("Failed to load Pagefind script:", error);
    };

    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      window.pagefindLoaded = false;
    };
  }, []);

  return null;
}
