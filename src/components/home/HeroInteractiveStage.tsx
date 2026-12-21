"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { getImageProps } from "next/image";
import {
  Building2,
  FileText,
  GitBranch,
  IdCard,
  LayoutGrid,
  Lock,
  Radio,
  Send,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import type {
  ClientDashboardView,
  DashboardPortal,
  DashboardView,
  default as NestSmsDashboardType,
  ResellerClientsTab,
  ResellerRoutesTab,
} from "@/components/ui/nest-sms-dashboard";
import { onFirstInteraction } from "@/lib/idle";
import { cn } from "@/lib/utils";

const loadDashboard = () => import("@/components/ui/nest-sms-dashboard").then((m) => m.default);
// Long enough for the dashboard's entry animations to finish behind the screenshot.
const REVEAL_DELAY_MS = 1400;

// The dashboard always renders at this desktop size and is scaled to fit, so every screen
// sees the desktop layout. Its breakpoints are container queries against this width.
const DESKTOP_W = 1280;
const DESKTOP_H = 720;
const DESKTOP_MEDIA_QUERY = "(min-width: 640px)";

function DesktopScale({ children, placeholder }: { children: ReactNode; placeholder: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth > 0) setScale(el.clientWidth / DESKTOP_W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="relative aspect-video w-full overflow-hidden rounded-xl sm:rounded-2xl"
    >
      {children ? (
        <div
          className="@container absolute top-0 left-0 origin-top-left"
          style={{ width: DESKTOP_W, height: DESKTOP_H, transform: `scale(${scale})` }}
        >
          {children}
        </div>
      ) : null}
      {/* Outside the scaled layer: the image fits the box itself, so it's right before JS runs. */}
      {placeholder}
    </div>
  );
}

interface PerspectiveTab<T extends string> {
  id: T;
  label: string;
  icon: LucideIcon;
}

const RESELLER_PERSPECTIVE_TABS: PerspectiveTab<DashboardView>[] = [
  { id: "dashboard", label: "Overview Dashboard", icon: LayoutGrid },
  { id: "live-messages", label: "Live Messages", icon: Radio },
  { id: "routes", label: "Sender Routes", icon: GitBranch },
  { id: "clients", label: "Direct Clients", icon: Users },
];

const CLIENT_PERSPECTIVE_TABS: PerspectiveTab<ClientDashboardView>[] = [
  { id: "dashboard", label: "Overview Dashboard", icon: LayoutGrid },
  { id: "send-sms", label: "Send SMS", icon: Send },
  { id: "routes", label: "Sender IDs", icon: IdCard },
  { id: "templates", label: "Templates", icon: FileText },
];

export default function HeroInteractiveStage() {
  const [portalMode, setPortalMode] = useState<DashboardPortal>("reseller");
  const [resellerView, setResellerView] = useState<DashboardView>("dashboard");
  const [routesTab, setRoutesTab] = useState<ResellerRoutesTab>("shared");
  const [clientsTab, setClientsTab] = useState<ResellerClientsTab>("business");
  const [clientView, setClientView] = useState<ClientDashboardView>("dashboard");

  const resellerUrlPath =
    resellerView === "live-messages"
      ? "myaccount.nestsms.com/reseller/live-messages"
      : resellerView === "routes"
        ? `myaccount.nestsms.com/reseller/sender-id/${routesTab}`
        : resellerView === "clients"
          ? clientsTab === "business"
            ? "myaccount.nestsms.com/reseller/clients"
            : "myaccount.nestsms.com/reseller/resellers"
          : "myaccount.nestsms.com/reseller/dashboard";

  const clientUrlPath =
    clientView === "send-sms"
      ? "myaccount.nestsms.com/send-sms"
      : clientView === "routes"
        ? "myaccount.nestsms.com/sender-id"
        : clientView === "templates"
          ? "myaccount.nestsms.com/templates"
          : clientView === "contacts"
            ? "myaccount.nestsms.com/contacts"
            : "myaccount.nestsms.com/dashboard";

  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  // The hero first paints a screenshot of the overview; on desktop/tablet (>= 640px), the real
  // dashboard's JS loads on the visitor's first interaction and replaces it.
  // Mobile (< 640px) stays on the static client dashboard screenshot without loading the dashboard JS.
  const [isDesktop, setIsDesktop] = useState(false);
  const [Dashboard, setDashboard] = useState<typeof NestSmsDashboardType | null>(null);
  const [revealed, setRevealed] = useState(false);
  const loadStarted = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const startLoading = () => {
    if (loadStarted.current) return;
    loadStarted.current = true;
    loadDashboard().then((C) => setDashboard(() => C));
  };

  // The live dashboard is ~5,700 lines of UI; rendering it while the page loads blocked the
  // main thread for over a second, so it now waits for the visitor's first scroll or mouse move.
  useEffect(() => {
    if (!isDesktop) return;
    return onFirstInteraction(startLoading);
  }, [isDesktop]);

  useEffect(() => {
    if (!Dashboard || revealed) return;
    const t = window.setTimeout(() => setRevealed(true), REVEAL_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [Dashboard, revealed]);

  // A click means the user wants the live view now, not after the reveal delay.
  const goLive = () => {
    if (!isDesktop) return;
    startLoading();
    setRevealed(true);
  };

  const showLiveDashboard = isDesktop && revealed && Boolean(Dashboard);

  const {
    props: { srcSet: desktopSrcSet, sizes: desktopSizes },
  } = getImageProps({
    src: "/images/home/hero-dashboard.avif",
    alt: "Nest SMS reseller dashboard showing SMS credits, messages sent, revenue and SMS traffic",
    width: 2560,
    height: 1440,
    quality: 75,
    sizes: "(min-width: 1380px) 1340px, 100vw",
  });

  const {
    props: { srcSet: mobileSrcSet, alt: mobileAlt, ...mobileImgProps },
  } = getImageProps({
    src: "/images/home/hero-client-dashboard.avif",
    alt: "Nest SMS client dashboard showing SMS credits, campaigns, sender IDs and delivery overview",
    width: 2560,
    height: 1440,
    // Full 2560px original (~120 KB) instead of the optimizer's 1200px resize, so the
    // dashboard's tiny text stays crisp on phones, even when zoomed in.
    unoptimized: true,
    loading: "eager",
  });

  const isClientPortal = portalMode === "client";
  const activeTabs = isClientPortal ? CLIENT_PERSPECTIVE_TABS : RESELLER_PERSPECTIVE_TABS;
  const activeTabId = isClientPortal ? clientView : resellerView;

  const tabDomId = (viewId: string) => `${baseId}-${portalMode}-tab-${viewId}`;

  const selectPerspectiveTab = (nextId: string) => {
    goLive();
    if (isClientPortal) {
      setClientView(nextId as ClientDashboardView);
    } else {
      setResellerView(nextId as DashboardView);
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % activeTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + activeTabs.length) % activeTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = activeTabs.length - 1;
    }

    if (nextIndex < 0) return;
    event.preventDefault();
    const nextTab = activeTabs[nextIndex];
    if (!nextTab) return;
    selectPerspectiveTab(nextTab.id);
    const nextButton = tabButtonRefs.current[nextIndex];
    nextButton?.focus();
    nextButton?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const handlePortalSwitch = (nextPortal: DashboardPortal) => {
    goLive();
    setPortalMode(nextPortal);
    if (nextPortal === "reseller") {
      setResellerView("dashboard");
    } else {
      setClientView("dashboard");
    }
  };

  return (
    <div className="relative mx-auto mt-10 w-full max-w-[1380px] px-3 sm:mt-12 sm:px-6 lg:px-8 xl:max-[1699px]:max-w-[1200px]">
      <div className="mb-4 hidden flex-col items-center justify-center gap-3 sm:flex xl:flex-row xl:justify-between">
        {/* Prominent Reseller ↔ Client Portal Switch */}
        <div
          role="group"
          aria-label="Switch dashboard portal"
          className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 p-1 shadow-sm backdrop-blur-md"
        >
          <button
            type="button"
            aria-pressed={portalMode === "reseller"}
            onClick={() => handlePortalSwitch("reseller")}
            className={cn(
              "focus-visible:outline-primary relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 sm:text-[13px]",
              portalMode === "reseller" ? "text-white" : "text-slate-600 hover:text-slate-900",
            )}
          >
            {portalMode === "reseller" ? (
              <motion.span
                layoutId="hero-portal-switch-pill"
                aria-hidden="true"
                transition={{ type: "spring", bounce: 0, duration: 0.38 }}
                className="bg-primary-gradient absolute inset-0 -z-10 rounded-full shadow-xs"
              />
            ) : null}
            <Building2 className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Reseller Dashboard</span>
          </button>

          <button
            type="button"
            aria-pressed={portalMode === "client"}
            onClick={() => handlePortalSwitch("client")}
            className={cn(
              "focus-visible:outline-primary relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 sm:text-[13px]",
              portalMode === "client" ? "text-white" : "text-slate-600 hover:text-slate-900",
            )}
          >
            {portalMode === "client" ? (
              <motion.span
                layoutId="hero-portal-switch-pill"
                aria-hidden="true"
                transition={{ type: "spring", bounce: 0, duration: 0.38 }}
                className="bg-primary-gradient absolute inset-0 -z-10 rounded-full shadow-xs"
              />
            ) : null}
            <UserRound className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Client Dashboard</span>
          </button>
        </div>

        {/* Perspective Tabs for Active Portal */}
        <div
          role="tablist"
          aria-label={
            isClientPortal
              ? "Explore Nest SMS client portal views"
              : "Explore Nest SMS reseller portal views"
          }
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-3xl border border-slate-200/90 bg-white/90 p-1 shadow-sm backdrop-blur-md sm:rounded-full"
        >
          {activeTabs.map((tab, index) => {
            const isSelected = activeTabId === tab.id;
            const IconComponent = tab.icon;

            return (
              <button
                key={`${portalMode}-${tab.id}`}
                ref={(node) => {
                  tabButtonRefs.current[index] = node;
                }}
                id={tabDomId(tab.id)}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={(event) => {
                  selectPerspectiveTab(tab.id);
                  event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                }}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "focus-visible:outline-primary relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 sm:px-4 sm:text-[13px]",
                  isSelected
                    ? "border-primary text-primary"
                    : "border-transparent text-slate-600 hover:text-slate-900",
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="hero-perspective-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                    className="bg-primary/10 absolute inset-0 -z-10 rounded-full"
                  />
                ) : null}
                <IconComponent
                  className={cn(
                    "size-3.5 shrink-0",
                    isSelected ? "text-primary" : "text-slate-500",
                  )}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="from-primary/20 pointer-events-none absolute -inset-x-6 -top-8 bottom-6 -z-10 rounded-[2.5rem] bg-linear-to-b via-indigo-200/20 to-transparent blur-3xl"
        />

        <div
          role="tabpanel"
          aria-labelledby={tabDomId(activeTabId)}
          className="w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-1.5 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.22)] backdrop-blur-sm sm:rounded-[22px] sm:p-2"
        >
          {/* Browser Chrome Bar */}
          <div className="mb-1.5 flex items-center justify-between gap-2 rounded-t-xl border border-slate-200/70 bg-slate-50/90 px-2.5 py-1.5 sm:gap-3 sm:rounded-t-2xl sm:px-4 sm:py-2">
            <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10.5px] font-medium text-slate-500 shadow-2xs sm:px-3 sm:text-[11px]">
              <Lock className="size-3 shrink-0 text-emerald-600" aria-hidden="true" />
              <span className="hidden truncate sm:inline">
                {isClientPortal ? clientUrlPath : resellerUrlPath}
              </span>
              <span className="truncate sm:hidden">myaccount.nestsms.com/dashboard</span>
            </div>

            <span className="bg-primary/10 text-primary ring-primary/20 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ring-1 sm:px-2.5 sm:text-[11px]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
              />
              <span className="hidden sm:inline">
                {isClientPortal ? "Client View" : "Reseller View"}
              </span>
              <span className="sm:hidden">Client</span>
            </span>
          </div>

          {/* Dashboard: desktop layout at >= 640px, static client screenshot on mobile */}
          <DesktopScale
            placeholder={
              showLiveDashboard ? null : (
                <picture className="absolute inset-0 block h-full w-full">
                  <source media={DESKTOP_MEDIA_QUERY} srcSet={desktopSrcSet} sizes={desktopSizes} />
                  <img
                    {...mobileImgProps}
                    alt={mobileAlt}
                    srcSet={mobileSrcSet}
                    fetchPriority="high"
                    className="h-full w-full rounded-xl object-cover sm:rounded-2xl"
                    onPointerDown={goLive}
                  />
                </picture>
              )
            }
          >
            {isDesktop && Dashboard ? (
              // Mounted hidden so its entry animations play behind the screenshot, then shown.
              <div
                className={cn(
                  "h-full transition-opacity duration-300",
                  revealed ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                aria-hidden={!revealed}
              >
                <Dashboard
                  portalMode={portalMode}
                  onPortalModeChange={handlePortalSwitch}
                  activeView={resellerView}
                  onViewChange={setResellerView}
                  routesTab={routesTab}
                  onRoutesTabChange={setRoutesTab}
                  clientsTab={clientsTab}
                  onClientsTabChange={setClientsTab}
                  clientView={clientView}
                  onClientViewChange={setClientView}
                  className="h-full rounded-2xl"
                />
              </div>
            ) : null}
          </DesktopScale>
        </div>
      </div>
    </div>
  );
}
