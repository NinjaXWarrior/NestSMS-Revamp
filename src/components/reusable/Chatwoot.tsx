"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { onFirstInteraction } from "@/lib/idle";

declare global {
  interface Window {
    chatwootSettings: {
      position: string;
      type: string;
      launcherTitle: string;
    };
    chatwootSDK: {
      run: (config: { websiteToken: string; baseUrl: string }) => void;
    };
    $chatwoot: {
      toggleBubbleVisibility: (visibility: string) => void;
      setSettings: (settings: unknown) => void;
      hasLoaded: boolean;
      toggle: () => void;
    };
  }
}

const Chatwoot = () => {
  const [isChatLoaded, setIsChatLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loadChatwoot = (openWhenReady = true) => {
    if (isChatLoaded || isLoading) return;

    setIsLoading(true);

    window.chatwootSettings = {
      position: "right",
      type: "standard",
      launcherTitle: "",
    };

    (function (d, t) {
      const BASE_URL = "https://chat.nestnepal.com";
      const g = d.createElement(t) as HTMLScriptElement;
      const s = d.getElementsByTagName(t)[0];
      g.src = BASE_URL + "/packs/js/sdk.js";
      g.defer = true;
      g.async = true;
      (s?.parentNode ?? d.body).insertBefore(g, s?.parentNode ? s : null);

      let checkChatwoot: ReturnType<typeof setInterval> | undefined;
      const timeout = window.setTimeout(() => {
        if (checkChatwoot) clearInterval(checkChatwoot);
        setIsLoading(false);
      }, 15000);

      g.onerror = () => {
        window.clearTimeout(timeout);
        if (checkChatwoot) clearInterval(checkChatwoot);
        g.remove(); // so a retry (or useChatwoot) injects a fresh script
        setIsLoading(false);
      };

      g.onload = function () {
        if (!window.chatwootSDK) {
          window.clearTimeout(timeout);
          setIsLoading(false);
          return;
        }
        window.chatwootSDK.run({
          websiteToken: "9aFiH2yWo1Cc3SLaAj1VZEE4",
          baseUrl: BASE_URL,
        });
        checkChatwoot = setInterval(() => {
          if (window.$chatwoot && window.$chatwoot.hasLoaded) {
            clearInterval(checkChatwoot);
            window.clearTimeout(timeout);
            setIsChatLoaded(true);
            setIsLoading(false);
            if (openWhenReady) window.$chatwoot.toggle();
          }
        }, 500);
      };
    })(document, "script");
  };

  // Load on the visitor's first scroll, tap or mouse move, not on mount: the widget pulls in
  // about 1 MB of script and 1.5 MB of CSS that competed with the hero during page load.
  // The "Chat with us" button above loads it straight away if clicked first.
  useEffect(() => {
    return onFirstInteraction(() => loadChatwoot(false));
    // The loader intentionally runs once for the lifetime of the root layout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Once loaded, Chatwoot's own launcher takes over
  const showButton = !isChatLoaded;

  return (
    <div className="fixed bottom-6 left-6 z-999">
      {showButton && (
        <>
          {isLoading ? (
            <div
              className="flex w-36 items-center justify-center rounded-full bg-black px-5 py-3 text-white shadow-lg"
              style={{
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen-Sans, Ubuntu, Cantarell, Helvetica Neue, Arial, sans-serif",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              <span>Loading...</span>
            </div>
          ) : (
            <button
              onClick={() => loadChatwoot()}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-black px-4 py-2.5 text-white transition-all hover:shadow-[0_8px_24px_rgba(0,0,0,0.16)_!important] sm:px-5 sm:py-3"
              style={{
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen-Sans, Ubuntu, Cantarell, Helvetica Neue, Arial, sans-serif",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              <MessageCircle fill="#fff" className="h-5 w-5 -scale-x-100" />
              Chat with us
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Chatwoot;
