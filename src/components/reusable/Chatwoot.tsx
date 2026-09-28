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

  const loadChatwoot = () => {
    if (isChatLoaded || isLoading) return;

    setIsLoading(true);

    window.chatwootSettings = {
      position: "left",
      type: "expanded_bubble",
      launcherTitle: "Chat with us",
    };

    (function (d, t) {
      const BASE_URL = "https://chat.nestnepal.com";
      const g = d.createElement(t) as HTMLScriptElement;
      const s = d.getElementsByTagName(t)[0];
      g.src = BASE_URL + "/packs/js/sdk.js";
      g.defer = true;
      g.async = true;
      if (s && s.parentNode) {
        s.parentNode.insertBefore(g, s);
      }

      g.onload = function () {
        window.chatwootSDK.run({
          websiteToken: "9aFiH2yWo1Cc3SLaAj1VZEE4",
          baseUrl: BASE_URL,
        });
        const checkChatwoot = setInterval(() => {
          if (window.$chatwoot && window.$chatwoot.hasLoaded) {
            clearInterval(checkChatwoot);
            setIsChatLoaded(true);
            setIsLoading(false);
            window.$chatwoot.toggle();
          }
        }, 500);
      };
    })(document, "script");
  };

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
              onClick={loadChatwoot}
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
