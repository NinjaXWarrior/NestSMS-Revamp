"use client";

import { useCallback, useRef } from "react";

/**
 * Returns a function that lazily loads the Chatwoot SDK (once) and
 * toggles the chat widget open.
 *
 * Safe to call multiple times — subsequent calls simply toggle
 * the already-loaded widget.
 */
export function useChatwoot() {
  const loadingRef = useRef(false);
  const loadedRef = useRef(false);

  const openChatwoot = useCallback(() => {
    // Already loaded → just toggle open
    if (loadedRef.current && window.$chatwoot?.hasLoaded) {
      window.$chatwoot.toggle();
      return;
    }

    // Already in the middle of loading
    if (loadingRef.current) return;

    loadingRef.current = true;

    window.chatwootSettings = {
      position: "left",
      type: "expanded_bubble",
      launcherTitle: "Chat with us",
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

  return { openChatwoot };
}
