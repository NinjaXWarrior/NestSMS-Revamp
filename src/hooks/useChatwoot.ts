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

  // Mirror the widget's open/close state from Chatwoot's custom event
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ isOpen: boolean }>).detail;
      setIsChatwootOpen(detail?.isOpen ?? false);
    };
    window.addEventListener("chatwoot:widget-toggle", handler);
    return () => window.removeEventListener("chatwoot:widget-toggle", handler);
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

    //restart ho ja

    g.onload = () => {
      window.chatwootSDK.run({
        websiteToken: "KcsWP5aqEcGq3FQtrFvAwpJn",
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
