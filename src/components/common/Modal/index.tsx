"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import ModalInfoPane from "./ModalInfoPane";
import QuoteForm from "./QuoteForm";
import StatusModal from "./StatusModal";
import { useQuoteForm } from "./useQuoteForm";

export default function Modal({
  isOpen,
  onClose,
  onMigrateClick,
}: {
  isOpen: boolean;
  onClose: () => void;
  onMigrateClick?: () => void;
}) {
  const form = useQuoteForm({ onClose });

  useEffect(() => {
    if (typeof window === "undefined") return;
    // restart
    const applyChatwootVisibility = () => {
      const chatwoot = window.$chatwoot;
      if (chatwoot?.setSettings) {
        chatwoot.setSettings({ hideMessageBubble: isOpen });
      } else {
        window.chatwootSettings = Object.assign({}, window.chatwootSettings, {
          hideMessageBubble: isOpen,
        });
      }
      if (chatwoot?.toggleBubbleVisibility)
        chatwoot.toggleBubbleVisibility(isOpen ? "hide" : "show");
      if (isOpen) chatwoot?.toggle?.();
    };

    window.addEventListener("chatwoot:ready", applyChatwootVisibility);
    applyChatwootVisibility();
    document.body.classList.toggle("chatwoot-hidden", isOpen);

    return () => {
      window.removeEventListener("chatwoot:ready", applyChatwootVisibility);
      document.body.classList.remove("chatwoot-hidden");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen && !form.statusModal.open) return null;

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      {isOpen && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6 md:p-10">
          <div className="w-full max-w-5xl overflow-hidden rounded-sm md:rounded-2xl">
            <div className="relative max-h-[90dvh] w-full max-w-6xl overflow-y-auto overscroll-contain rounded-sm shadow-2xl md:rounded-2xl xl:scrollbar-none xl:[&::-webkit-scrollbar]:hidden">
              <div className="flex w-full items-stretch gap-8 overflow-hidden rounded-xl xl:grid xl:grid-cols-2">
                <QuoteForm onClose={onClose} {...form} />
                <ModalInfoPane onMigrateClick={onMigrateClick} />
              </div>
            </div>
          </div>
        </div>
      )}

      <StatusModal
        open={form.statusModal.open}
        type={form.statusModal.type}
        message={form.statusModal.message}
        onClose={form.closeStatusModal}
      />
    </>,
    document.body,
  );
}
