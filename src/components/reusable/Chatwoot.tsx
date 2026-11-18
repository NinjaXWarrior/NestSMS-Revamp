"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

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
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);

  // Track widget open/close state via Chatwoot's custom event
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ isOpen: boolean }>).detail;
      setIsWidgetOpen(detail?.isOpen ?? false);
    };
    window.addEventListener("chatwoot:widget-toggle", handler);
    return () => window.removeEventListener("chatwoot:widget-toggle", handler);
  }, []);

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
        setIsLoading(false);
      };

      g.onload = function () {
        if (!window.chatwootSDK) {
          window.clearTimeout(timeout);
          setIsLoading(false);
          return;
        }
        window.chatwootSDK.run({
          websiteToken: "KcsWP5aqEcGq3FQtrFvAwpJn",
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

  // Load on page mount so the native Chatwoot launcher appears on localhost
  // without requiring the fallback button to be clicked first.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadChatwoot(false);
    }, 0);

    return () => window.clearTimeout(timer);
    // The loader intentionally runs once for the lifetime of the root layout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //kjdhedhe

  // Hide our button when the widget is open — Chatwoot has its own close button
  const showButton = !isChatLoaded && !isWidgetOpen;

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
