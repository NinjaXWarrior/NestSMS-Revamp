"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, Check, Globe, Laptop, Smartphone, Tablet, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ActualLoginPreview,
  type LoginThemeOption,
  type PaymentGatewayKey,
} from "./ActualLoginPreview";

interface ThemeStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type StudioViewport = "desktop" | "tablet" | "mobile";

const STUDIO_THEMES: Array<{ id: Exclude<LoginThemeOption, "default">; name: string }> = [
  { id: "realistic", name: "Realistic" },
  { id: "simple", name: "Simple" },
  { id: "nested1", name: "Nested" },
  { id: "mirror", name: "Mirror" },
  { id: "message1", name: "Message" },
];

const COLOR_SWATCHES = ["#2375e0", "#0f766e", "#6d28d9", "#e11d48"];

const GATEWAY_LIST: Array<{ id: PaymentGatewayKey; label: string }> = [
  { id: "esewa", label: "eSewa" },
  { id: "khalti", label: "Khalti" },
  { id: "fonepay", label: "Fonepay" },
];

/**
 * Full-screen interactive Theme Studio modal modeled after ThemeStudio.tsx
 * in Client Area V2 (Screenshot 3).
 */
export function ThemeStudioModal({ isOpen, onClose }: ThemeStudioModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [selectedTheme, setSelectedTheme] =
    useState<Exclude<LoginThemeOption, "default">>("realistic");
  const [viewport, setViewport] = useState<StudioViewport>("desktop");
  const [brandName, setBrandName] = useState("Himalaya SMS");
  const [primaryColor, setPrimaryColor] = useState("#2375e0");
  const [logoHeight, setLogoHeight] = useState(30);
  const [payments, setPayments] = useState<PaymentGatewayKey[]>(["esewa", "khalti", "fonepay"]);
  const [loginTitle, setLoginTitle] = useState("Welcome back.");
  const [loginSubtitle, setLoginSubtitle] = useState(
    "Sign in to access your documents and complete your next step.",
  );
  const [isSaved, setIsSaved] = useState(false);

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

  const toggleGateway = (gatewayId: PaymentGatewayKey) => {
    setIsSaved(false);
    setPayments((previous) =>
      previous.includes(gatewayId)
        ? previous.filter((item) => item !== gatewayId)
        : [...previous, gatewayId],
    );
  };

  const handleDiscard = () => {
    setSelectedTheme("realistic");
    setViewport("desktop");
    setBrandName("Himalaya SMS");
    setPrimaryColor("#2375e0");
    setLogoHeight(30);
    setPayments(["esewa", "khalti", "fonepay"]);
    setLoginTitle("Welcome back.");
    setLoginSubtitle("Sign in to access your documents and complete your next step.");
    setIsSaved(false);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="reseller-studio-dialog m-auto h-[90dvh] max-h-[94dvh] w-[min(97vw,86rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 font-sans text-slate-900 shadow-2xl"
    >
      {/* Studio Top Bar matching ThemeStudio.tsx */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCloseClick}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to steps
          </button>

          <div>
            <h1 id={titleId} className="text-sm font-bold text-slate-900">
              Configure your system
            </h1>
            <p className="text-xs text-slate-500">sms.yourcompany.com</p>
          </div>
        </div>

        {/* Viewport Switcher */}
        <div className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 sm:inline-flex">
          {(
            [
              { id: "desktop", label: "Desktop", icon: Laptop },
              { id: "tablet", label: "Tablet", icon: Tablet },
              { id: "mobile", label: "Mobile", icon: Smartphone },
            ] as const
          ).map((device) => {
            const DeviceIcon = device.icon;
            const isSelected = viewport === device.id;
            return (
              <button
                key={device.id}
                type="button"
                onClick={() => setViewport(device.id)}
                aria-label={`Preview ${device.label} viewport`}
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                  isSelected
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800",
                )}
              >
                <DeviceIcon className="size-3.5" aria-hidden="true" />
                <span>{device.label}</span>
              </button>
            );
          })}
        </div>

        {/* Save / Discard Controls */}
        <div className="flex items-center gap-2">
          {isSaved ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <Check className="size-3.5" aria-hidden="true" />
              Saved preview
            </span>
          ) : (
            <button
              type="button"
              onClick={handleDiscard}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              Discard
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSaved(true)}
            className="bg-primary hover:bg-primary/90 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={handleCloseClick}
            aria-label="Close Theme Studio"
            className="ml-1 flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Studio Stage: Live Login Canvas Left + Inspector Rail Right */}
      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,1fr)_350px]">
        {/* Canvas */}
        <div
          data-lenis-prevent
          className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto bg-slate-100 p-4 sm:p-8"
        >
          <div
            className={cn(
              "w-full transition-all duration-200",
              viewport === "desktop"
                ? "max-w-5xl"
                : viewport === "tablet"
                  ? "max-w-xl"
                  : "max-w-xs",
            )}
          >
            <div className="mb-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500">
              <Globe className="size-3.5 text-slate-400" aria-hidden="true" />
              <span>sms.yourcompany.com/login</span>
            </div>

            <ActualLoginPreview
              theme={selectedTheme}
              brandName={brandName}
              primaryColor={primaryColor}
              logoHeight={logoHeight}
              loginTitle={loginTitle}
              loginSubtitle={loginSubtitle}
              payments={payments}
              viewport={viewport}
            />
          </div>
        </div>

        {/* Right Inspector Rail */}
        <aside
          data-lenis-prevent
          className="min-h-0 space-y-5 overflow-y-auto border-t border-slate-200 bg-slate-50 p-5 lg:border-t-0 lg:border-l"
        >
          <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Branding Settings
          </p>

          {/* 1. Preset Theme Layout */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-700">Preset Theme Layout</span>
            <div className="grid grid-cols-2 gap-2">
              {STUDIO_THEMES.map((item) => {
                const isSelected = selectedTheme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedTheme(item.id);
                      setIsSaved(false);
                    }}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-left text-xs font-semibold transition",
                      isSelected
                        ? "border-primary bg-primary/5 text-primary ring-primary/20 ring-2"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
                    )}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Brand Name & Logo Size */}
          <div className="space-y-3 border-t border-slate-200 pt-4">
            <label className="block space-y-1">
              <span className="block text-xs font-semibold text-slate-700">Brand Name</span>
              <input
                type="text"
                value={brandName}
                onChange={(event) => {
                  setBrandName(event.target.value);
                  setIsSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-blue-500"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold text-slate-700">Logo size</span>
                <span className="tabular-nums">{logoHeight}px</span>
              </div>
              <input
                type="range"
                min={20}
                max={44}
                value={logoHeight}
                onChange={(event) => {
                  setLogoHeight(Number(event.target.value));
                  setIsSaved(false);
                }}
                className="accent-primary w-full cursor-pointer"
              />
            </label>
          </div>

          {/* 3. Colour */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <span className="block text-xs font-semibold text-slate-700">Primary Colour</span>
            <div className="flex items-center gap-2.5">
              {COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Select color ${swatch}`}
                  onClick={() => {
                    setPrimaryColor(swatch);
                    setIsSaved(false);
                  }}
                  className={cn(
                    "size-6 rounded-full border-2 transition-transform",
                    primaryColor === swatch
                      ? "scale-110 border-slate-900 ring-2 ring-slate-200"
                      : "border-white",
                  )}
                  style={{ backgroundColor: swatch }}
                />
              ))}
              <span className="ml-auto text-xs font-medium text-slate-500 uppercase tabular-nums">
                {primaryColor}
              </span>
            </div>
          </div>

          {/* 4. Payment Logos */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <span className="block text-xs font-semibold text-slate-700">Payment Logos</span>
            <div className="flex flex-wrap gap-1.5">
              {GATEWAY_LIST.map((gateway) => {
                const isEnabled = payments.includes(gateway.id);
                return (
                  <button
                    key={gateway.id}
                    type="button"
                    onClick={() => toggleGateway(gateway.id)}
                    aria-pressed={isEnabled}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors",
                      isEnabled
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-slate-200 bg-white text-slate-500",
                    )}
                  >
                    {gateway.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Theme Content */}
          <div className="space-y-3 border-t border-slate-200 pt-4">
            <span className="block text-xs font-semibold text-slate-700">Theme Content</span>
            <label className="block space-y-1">
              <span className="block text-xs text-slate-500">Login title</span>
              <input
                type="text"
                value={loginTitle}
                onChange={(event) => {
                  setLoginTitle(event.target.value);
                  setIsSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block space-y-1">
              <span className="block text-xs text-slate-500">Login subtitle</span>
              <textarea
                rows={2}
                value={loginSubtitle}
                onChange={(event) => {
                  setLoginSubtitle(event.target.value);
                  setIsSaved(false);
                }}
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-blue-500"
              />
            </label>
          </div>
        </aside>
      </div>
    </dialog>
  );
}
