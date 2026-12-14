"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Returns a function that lazily loads the Chatwoot SDK (once) and
 * toggles the chat widget open, plus a reactive `isChatwootOpen` boolean
 * that tracks whether the widget is currently open.
 *
 * Safe to call multiple times — subsequent calls simply toggle
 * the already-loaded widget.
 */
export function useChatwoot() {
  const loadingRef = useRef(false);
  const loadedRef = useRef(false);
  const [isChatwootOpen, setIsChatwootOpen] = useState(false);

  // Mirror the widget's open/close state from Chatwoot's SDK events
  useEffect(() => {
    const onOpen = () => setIsChatwootOpen(true);
    const onClose = () => setIsChatwootOpen(false);
    window.addEventListener("chatwoot:opened", onOpen);
    window.addEventListener("chatwoot:closed", onClose);
    return () => {
      window.removeEventListener("chatwoot:opened", onOpen);
      window.removeEventListener("chatwoot:closed", onClose);
    };
  }, []);

  const openChatwoot = useCallback(() => {
    // Already loaded → just toggle open
    if (window.$chatwoot?.hasLoaded) {
      loadedRef.current = true;
      loadingRef.current = false;
      window.$chatwoot.toggle();
      return;
    }

    // Already in the middle of loading
    if (loadingRef.current) return;

    loadingRef.current = true;

    // The root layout's <Chatwoot /> injects the SDK on mount; wait for it instead of loading a second widget
    if (document.querySelector('script[src$="/packs/js/sdk.js"]')) {
      window.addEventListener(
        "chatwoot:ready",
        () => {
          loadedRef.current = true;
          loadingRef.current = false;
          window.$chatwoot.toggle();
        },
        { once: true },
      );
      return;
    }

    window.chatwootSettings = {
      position: "right",
      type: "standard",
      launcherTitle: "",
    };

    const BASE_URL = "https://chat.nestnepal.com";
    const g = document.createElement("script") as HTMLScriptElement;
    const s = document.getElementsByTagName("script")[0];
    g.src = BASE_URL + "/packs/js/sdk.js";
    g.defer = true;
    g.async = true;

    if (s && s.parentNode) {
      s.parentNode.insertBefore(g, s);
    }

    g.onload = () => {
      window.chatwootSDK.run({
        websiteToken: "9aFiH2yWo1Cc3SLaAj1VZEE4",
        baseUrl: BASE_URL,
      });

      const check = setInterval(() => {
        if (window.$chatwoot && window.$chatwoot.hasLoaded) {
          clearInterval(check);
          loadedRef.current = true;
          loadingRef.current = false;
          window.$chatwoot.toggle();
        }
      }, 500);
    };
  }, []);

  return { openChatwoot, isChatwootOpen };
}
