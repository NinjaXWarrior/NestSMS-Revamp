"use client";

import { useEffect, useId, useRef } from "react";
import { Check, X } from "lucide-react";
import { RESELLER_CHECKLIST_ITEMS } from "./steps-data";

interface ReadinessChecklistDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Native <dialog> modal presenting the 6 readiness items before starting reseller setup.
 */
export function ReadinessChecklistDialog({ isOpen, onClose }: ReadinessChecklistDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleNativeClose);

    // Safari fallback for declarative light-dismiss (`closedby="any"`).
    let cleanupLightDismiss: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;

      const isPointerOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      const handlePointerDown = (event: PointerEvent) => {
        pressedOutside = isPointerOutside(event);
      };

      const handlePointerUp = (event: PointerEvent) => {
        if (pressedOutside && isPointerOutside(event) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      cleanupLightDismiss?.();
    };
  }, [onClose]);

  const handleCloseClick = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="reseller-checklist-dialog m-auto max-h-[86dvh] w-[min(94vw,48rem)] overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
    >
      <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
        <div>
          <h1 id={titleId} className="text-xl font-bold tracking-tight text-slate-900">
            Before you start
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Keep these six items ready so reseller setup finishes smoothly.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCloseClick}
          aria-label="Close readiness checklist"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </header>

      <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <ul className="divide-y divide-slate-100">
          {RESELLER_CHECKLIST_ITEMS.map((item) => (
            <li key={item.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
              <Check className="text-primary mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[15px] font-semibold text-slate-900">{item.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
