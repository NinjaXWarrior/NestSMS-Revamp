"use client";

import Image from "next/image";
import { Check, Eye, Lock, Mail, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type LoginThemeOption =
  "default" | "realistic" | "simple" | "nested1" | "mirror" | "message1";

export type PaymentGatewayKey = "esewa" | "khalti" | "fonepay";

export interface ActualLoginPreviewProps {
  theme: LoginThemeOption;
  brandName: string;
  primaryColor: string;
  logoHeight?: number;
  loginTitle?: string;
  loginSubtitle?: string;
  payments?: PaymentGatewayKey[];
  viewport?: "desktop" | "tablet" | "mobile";
  compact?: boolean;
}

const PAYMENT_ASSET_MAP: Record<PaymentGatewayKey, { label: string; src: string }> = {
  esewa: { label: "eSewa", src: "/images/shared/payments/esewa.svg" },
  khalti: { label: "Khalti", src: "/images/shared/payments/khalti.svg" },
  fonepay: { label: "Fonepay", src: "/images/shared/payments/fonepay.svg" },
};

function BrandBadge({
  brandName,
  primaryColor,
  logoHeight = 28,
  compact = false,
}: {
  brandName: string;
  primaryColor: string;
  logoHeight?: number;
  compact?: boolean;
}) {
  const size = compact ? Math.max(16, Math.round(logoHeight * 0.64)) : logoHeight;
  const words = (brandName || "New Brand").trim().split(/\s+/);
  const tail = words.length > 1 ? words.pop() : undefined;

  return (
    <div className="flex min-w-0 items-center gap-2">
      {/* Sample reseller mark: two overlapping peaks */}
      <svg
        width={size * 1.25}
        height={size}
        viewBox="2 4 20 16"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M9 19 15.5 8 22 19Z" fill={primaryColor} opacity={0.4} />
        <path d="M2 19 9.5 5 17 19Z" fill={primaryColor} />
      </svg>
      <span
        className={cn(
          "truncate tracking-tight text-slate-900",
          compact ? "text-[13px]" : "text-[15px]",
        )}
      >
        <span className="font-semibold">{words.join(" ")}</span>
        {tail && <span className="ml-1 font-normal text-slate-500">{tail}</span>}
      </span>
    </div>
  );
}

function LoginFormMock({
  title,
  subtitle,
  primaryColor,
  buttonLabel = "Login",
  compact = false,
}: {
  title: string;
  subtitle: string;
  primaryColor: string;
  buttonLabel?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex w-full flex-col", compact ? "gap-2" : "gap-3.5")}>
      <div>
        <h4
          className={cn(
            "font-semibold tracking-tight text-slate-900",
            compact ? "text-sm leading-tight" : "text-xl leading-snug",
          )}
        >
          {title}
        </h4>
        <p className={cn("mt-0.5 text-slate-500", compact ? "text-[10px]" : "text-xs")}>
          {subtitle}
        </p>
      </div>

      <div className={cn("space-y-1", compact ? "text-[9.5px]" : "text-xs")}>
        <span className="block font-medium text-slate-700">Email address</span>
        <div
          className={cn(
            "flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-400",
            compact ? "px-2.5 py-1.5" : "px-3 py-2",
          )}
        >
          <span className="min-w-0 truncate">e.g. client@company.com</span>
          <Mail className={cn("shrink-0", compact ? "size-3" : "size-3.5")} aria-hidden="true" />
        </div>
      </div>

      <div className={cn("space-y-1", compact ? "text-[9.5px]" : "text-xs")}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium whitespace-nowrap text-slate-700">Password</span>
          <span className="font-medium whitespace-nowrap" style={{ color: primaryColor }}>
            Forgot password?
          </span>
        </div>
        <div
          className={cn(
            "flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-400",
            compact ? "px-2.5 py-1.5" : "px-3 py-2",
          )}
        >
          <span>••••••••••••</span>
          <Eye className={cn("shrink-0", compact ? "size-3" : "size-3.5")} aria-hidden="true" />
        </div>
      </div>

      {!compact && (
        <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-2">
            <span className="flex size-4 items-center justify-center rounded border border-emerald-600 bg-emerald-50 text-emerald-700">
              <Check className="size-3" aria-hidden="true" />
            </span>
            I&apos;m not a robot
          </span>
          <ShieldCheck className="size-4 text-slate-400" aria-hidden="true" />
        </div>
      )}

      <div
        className={cn(
          "flex items-center justify-center rounded-xl font-semibold text-white",
          compact ? "py-1.5 text-[10.5px]" : "py-2.5 text-xs",
        )}
        style={{ backgroundColor: primaryColor }}
      >
        {buttonLabel}
      </div>

      <p className={cn("text-center text-slate-400", compact ? "text-[9px]" : "text-[11px]")}>
        Don&apos;t have an account?{" "}
        <span className="font-semibold" style={{ color: primaryColor }}>
          Sign up!
        </span>
      </p>
    </div>
  );
}

/**
 * Faithful miniature/full-scale render of the actual Nest SMS login themes
 * from Client Area V2 (`NestTheme`, `RealisticTheme`, `SimpleTheme`, `NestedTheme`,
 * `MirrorTheme`, and `MessageTheme`).
 */
export function ActualLoginPreview({
  theme,
  brandName,
  primaryColor,
  logoHeight = 28,
  loginTitle,
  loginSubtitle,
  payments = ["esewa", "khalti", "fonepay"],
  viewport = "desktop",
  compact = false,
}: ActualLoginPreviewProps) {
  const isMobileView = viewport === "mobile";
  const resolvedTitle =
    loginTitle?.trim() || (theme === "default" ? "Sign in to your account" : "Welcome back.");
  const resolvedSubtitle =
    loginSubtitle?.trim() ||
    (theme === "default"
      ? "Access your dashboard, messages, and organization settings."
      : "Sign in to access your documents and complete your next step.");

  /* ── 1. Platform Default (NestTheme — Screenshot 2) ────────────────────── */
  if (theme === "default") {
    return (
      <div
        className={cn(
          "grid h-full overflow-hidden rounded-2xl border border-slate-200 bg-white font-sans",
          isMobileView ? "grid-cols-1" : "grid-cols-[0.95fr_1.05fr]",
          compact ? "min-h-[410px] xl:min-h-[460px]" : "min-h-[560px]",
        )}
      >
        <div
          className={cn("flex flex-col justify-between bg-white", compact ? "p-4" : "p-6 sm:p-8")}
        >
          <BrandBadge brandName={brandName} primaryColor={primaryColor} compact={compact} />
          <div className={compact ? "my-2" : "my-5"}>
            <LoginFormMock
              title={resolvedTitle}
              subtitle={resolvedSubtitle}
              primaryColor={primaryColor}
              buttonLabel="Sign in"
              compact={compact}
            />
          </div>
          <p className={cn("text-slate-400", compact ? "text-[9px]" : "text-[11px]")}>
            Copyright © {new Date().getFullYear()} {brandName}
          </p>
        </div>

        {!isMobileView && (
          <div
            className={cn(
              "relative flex flex-col justify-between overflow-hidden text-white",
              compact ? "p-4" : "p-7",
            )}
            style={{
              background:
                "radial-gradient(120% 90% at 50% 68%, #1d64f2 0%, #09359c 45%, #030e2f 100%)",
            }}
          >
            <p className={cn("font-medium tracking-tight", compact ? "text-xs" : "text-lg")}>
              Every message finds its way
            </p>
            <div className="flex items-center gap-2 text-xs text-blue-100/90">
              <Lock className="size-3.5 shrink-0" aria-hidden="true" />
              <span className={compact ? "text-[10px]" : "text-xs"}>
                Platform default · NTC &amp; Ncell routes ready
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ── 2. Simple Theme ───────────────────────────────────────────────────── */
  if (theme === "simple") {
    return (
      <div
        className={cn(
          "flex h-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 font-sans",
          compact ? "min-h-[410px] p-4 xl:min-h-[460px]" : "min-h-[560px] p-8",
        )}
      >
        <div className="mb-4">
          <BrandBadge
            brandName={brandName}
            primaryColor={primaryColor}
            logoHeight={logoHeight}
            compact={compact}
          />
        </div>
        <div
          className={cn(
            "w-full rounded-2xl border border-slate-200 bg-white shadow-sm",
            compact ? "max-w-[230px] p-3.5" : "max-w-sm p-6",
          )}
        >
          <LoginFormMock
            title={resolvedTitle}
            subtitle={resolvedSubtitle}
            primaryColor={primaryColor}
            compact={compact}
          />
        </div>
      </div>
    );
  }

  /* ── 3. Nested Theme (Dot-grid split card) ─────────────────────────────── */
  if (theme === "nested1") {
    return (
      <div
        className={cn(
          "flex h-full items-center justify-center rounded-xl border border-slate-200 font-sans",
          compact ? "min-h-[410px] p-3 xl:min-h-[460px]" : "min-h-[560px] p-6",
        )}
        style={{
          backgroundColor: primaryColor,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div
          className={cn(
            "grid w-full overflow-hidden rounded-2xl bg-white shadow-xl",
            isMobileView ? "grid-cols-1" : "grid-cols-2",
            compact ? "max-w-[360px]" : "max-w-2xl",
          )}
        >
          <div className={compact ? "p-3.5" : "p-6"}>
            <div className="mb-3">
              <BrandBadge
                brandName={brandName}
                primaryColor={primaryColor}
                logoHeight={logoHeight}
                compact={compact}
              />
            </div>
            <LoginFormMock
              title={resolvedTitle}
              subtitle={resolvedSubtitle}
              primaryColor={primaryColor}
              compact={compact}
            />
          </div>
          {!isMobileView && (
            <div
              className="relative flex flex-col justify-between p-5 text-white"
              style={{ backgroundColor: `color-mix(in srgb, ${primaryColor} 88%, #020617)` }}
            >
              <span className="text-xs font-semibold opacity-90">Live Delivery Preview</span>
              <div className="mx-auto w-28 overflow-hidden rounded-xl border border-white/20 bg-white/10 p-1">
                <Image
                  src="/images/reseller-studio/phone.png"
                  alt="SMS preview on phone"
                  width={180}
                  height={340}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ── 4. Mirror Theme (Hero left, white form right) ─────────────────────── */
  if (theme === "mirror") {
    return (
      <div
        className={cn(
          "grid h-full overflow-hidden rounded-xl border border-slate-200 bg-white font-sans",
          isMobileView ? "grid-cols-1" : "grid-cols-[1.05fr_0.95fr]",
          compact ? "min-h-[410px] xl:min-h-[460px]" : "min-h-[560px]",
        )}
      >
        {!isMobileView && (
          <div
            className={cn("flex flex-col justify-between text-white", compact ? "p-4" : "p-7")}
            style={{ backgroundColor: primaryColor }}
          >
            <div>
              <p className={cn("font-bold tracking-tight", compact ? "text-sm" : "text-xl")}>
                {brandName}
              </p>
              <p className={cn("mt-1 opacity-85", compact ? "text-[10px]" : "text-sm")}>
                Reliable bulk SMS, OTPs, and delivery reports on your own brand domain.
              </p>
            </div>
            <div className="mx-auto w-32">
              <Image
                src="/images/reseller-studio/phone.png"
                alt="Phone SMS preview"
                width={180}
                height={340}
                className="h-auto w-full object-contain drop-shadow-lg"
              />
            </div>
          </div>
        )}

        <div className={cn("flex flex-col justify-center", compact ? "p-3.5" : "p-6 sm:p-8")}>
          <div className="mb-3">
            <BrandBadge
              brandName={brandName}
              primaryColor={primaryColor}
              logoHeight={logoHeight}
              compact={compact}
            />
          </div>
          <LoginFormMock
            title={resolvedTitle}
            subtitle={resolvedSubtitle}
            primaryColor={primaryColor}
            compact={compact}
          />
        </div>
      </div>
    );
  }

  /* ── 5. Message Theme (Form left, sky-blue SMS chat right) ─────────────── */
  if (theme === "message1") {
    return (
      <div
        className={cn(
          "grid h-full overflow-hidden rounded-xl border border-slate-200 bg-white font-sans",
          isMobileView ? "grid-cols-1" : "grid-cols-[0.95fr_1.05fr]",
          compact ? "min-h-[410px] xl:min-h-[460px]" : "min-h-[560px]",
        )}
      >
        <div className={cn("flex flex-col justify-center", compact ? "p-3.5" : "p-6 sm:p-8")}>
          <div className="mb-3">
            <BrandBadge
              brandName={brandName}
              primaryColor={primaryColor}
              logoHeight={logoHeight}
              compact={compact}
            />
          </div>
          <LoginFormMock
            title={resolvedTitle}
            subtitle={resolvedSubtitle}
            primaryColor={primaryColor}
            compact={compact}
          />
        </div>

        {!isMobileView && (
          <div
            className={cn("flex flex-col justify-between bg-[#dbeafe]", compact ? "p-4" : "p-7")}
          >
            <div className="space-y-2">
              <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-xs bg-white px-3.5 py-2 text-xs font-medium text-slate-800 shadow-xs">
                Your OTP for {brandName} is 482913. Valid for 5 minutes.
              </div>
              <div
                className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-tr-xs px-3.5 py-2 text-xs font-medium text-white shadow-xs"
                style={{ backgroundColor: primaryColor }}
              >
                Delivered in 1.2s via NTC &amp; Ncell
              </div>
            </div>

            <div className="mx-auto w-32 pt-3">
              <Image
                src="/images/reseller-studio/phone.png"
                alt="Message theme phone preview"
                width={180}
                height={340}
                className="h-auto w-full object-contain drop-shadow-md"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ── 6. Realistic Theme (Screenshot 3 — Dashboard + overlapping Phone) ── */
  return (
    <div
      className={cn(
        "relative flex h-full overflow-hidden rounded-2xl border border-slate-200 font-sans",
        compact ? "min-h-[410px] xl:min-h-[460px]" : "min-h-[560px]",
      )}
      style={{ backgroundColor: primaryColor }}
    >
      {/* Left white frosted form panel */}
      <div
        className={cn(
          "relative z-10 flex flex-col justify-between bg-white",
          isMobileView ? "w-full" : "w-full sm:w-[45%] sm:rounded-r-2xl",
          compact ? "p-4" : "p-6 sm:p-7",
        )}
      >
        <BrandBadge
          brandName={brandName}
          primaryColor={primaryColor}
          logoHeight={logoHeight}
          compact={compact}
        />

        <div className={compact ? "my-2" : "my-4"}>
          <LoginFormMock
            title={resolvedTitle}
            subtitle={resolvedSubtitle}
            primaryColor={primaryColor}
            compact={compact}
          />
        </div>

        <p className={cn("text-slate-400", compact ? "text-[8.5px]" : "text-[11px]")}>
          Copyright © {new Date().getFullYear()} {brandName} · Terms &amp; Privacy
        </p>
      </div>

      {/* Right product showcase (Dashboard + overlapping Phone + Payment chips) */}
      {!isMobileView && (
        <div className="relative hidden flex-1 overflow-hidden sm:flex sm:flex-col sm:justify-between">
          {payments.length > 0 && (
            <div className={cn("relative z-20", compact ? "px-4 pt-3.5" : "px-7 pt-5")}>
              <p
                className={cn(
                  "font-medium text-white/95",
                  compact ? "mb-1 text-[10px]" : "mb-2 text-xs",
                )}
              >
                Payment gateways accepted
              </p>
              <div className="flex flex-wrap gap-1.5">
                {payments.map((gatewayKey) => {
                  const asset = PAYMENT_ASSET_MAP[gatewayKey];
                  return (
                    <span
                      key={gatewayKey}
                      className="inline-flex items-center rounded-md bg-white px-2 py-1 shadow-xs"
                    >
                      <Image
                        src={asset.src}
                        alt={asset.label}
                        width={48}
                        height={16}
                        className={cn("w-auto object-contain", compact ? "h-2.5" : "h-3.5")}
                      />
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Dashboard + overlapping Phone artwork */}
          <div className="relative mt-2 min-h-[300px] w-full flex-1">
            <div className="absolute top-[6%] right-0 left-[14%] overflow-hidden rounded-tl-xl shadow-2xl">
              <Image
                src="/images/reseller-studio/realistic.jpeg"
                alt="Reseller portal dashboard preview"
                width={661}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 left-[5%] z-20 w-[33%]">
              <Image
                src="/images/reseller-studio/phone.png"
                alt="SMS alert on mobile phone"
                width={249}
                height={473}
                className="h-auto w-full drop-shadow-[0_14px_30px_rgba(15,23,42,0.35)]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
