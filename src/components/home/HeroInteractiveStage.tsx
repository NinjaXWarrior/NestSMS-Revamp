"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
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
import { motion, useReducedMotion } from "motion/react";
import NestSmsDashboard, {
  type ClientDashboardView,
  type DashboardPortal,
  type DashboardView,
  type ResellerClientsTab,
  type ResellerRoutesTab,
} from "@/components/ui/nest-sms-dashboard";
import { EASE_OUT } from "@/components/ui/nest-sms-dashboard/MotionPrimitives";
import { cn } from "@/lib/utils";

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
  const shouldReduceMotion = useReducedMotion();

  const isClientPortal = portalMode === "client";
  const activeTabs = isClientPortal ? CLIENT_PERSPECTIVE_TABS : RESELLER_PERSPECTIVE_TABS;
  const activeTabId = isClientPortal ? clientView : resellerView;

  const tabDomId = (viewId: string) => `${baseId}-${portalMode}-tab-${viewId}`;

  const selectPerspectiveTab = (nextId: string) => {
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
    setPortalMode(nextPortal);
    if (nextPortal === "reseller") {
      setResellerView("dashboard");
    } else {
      setClientView("dashboard");
    }
  };

  return (
    <div className="relative mx-auto mt-10 w-full max-w-[1380px] px-3 sm:mt-12 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-col items-center justify-center gap-3 lg:flex-row lg:justify-between">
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
                className="absolute inset-0 -z-10 rounded-full bg-slate-900 shadow-xs"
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
          className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-slate-200/90 bg-white/90 p-1 shadow-sm backdrop-blur-md"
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

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="relative"
      >
        <div
          aria-hidden="true"
          className="from-primary/20 pointer-events-none absolute -inset-x-6 -top-8 bottom-6 -z-10 rounded-[2.5rem] bg-linear-to-b via-indigo-200/20 to-transparent blur-3xl"
        />

        <div
          role="tabpanel"
          aria-labelledby={tabDomId(activeTabId)}
          className="mx-auto w-full max-w-[393px] overflow-hidden rounded-[36px] border-[3px] border-slate-800/85 bg-white/95 p-2 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.28)] backdrop-blur-sm md:mx-0 md:max-w-none md:rounded-[22px] md:border md:border-slate-200/90 md:bg-white/85 md:p-2 md:shadow-[0_28px_70px_-24px_rgba(15,23,42,0.22)]"
        >
          {/* Mobile iPhone 17 Status Strip */}
          <div className="mb-1.5 flex items-center justify-between px-3 pt-1 text-[11px] font-semibold text-slate-900 md:hidden">
            <span>9:41</span>
            <span
              aria-hidden="true"
              className="h-4.5 w-24 rounded-full bg-slate-950 shadow-inner"
            />
            <span className="text-[10px] tracking-tight text-slate-700">5G</span>
          </div>

          {/* Desktop Browser Chrome Bar */}
          <div className="mb-1.5 hidden items-center justify-between gap-3 rounded-t-2xl border border-slate-200/70 bg-slate-50/90 px-4 py-2 md:flex">
            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-500 shadow-2xs">
              <Lock className="size-3 text-emerald-600" aria-hidden="true" />
              <span className="truncate">{isClientPortal ? clientUrlPath : resellerUrlPath}</span>
            </div>

            <span className="bg-primary/10 text-primary ring-primary/20 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
              />
              {isClientPortal ? "Client View" : "Reseller View"}
            </span>
          </div>

          {/* Fixed 16:9 Desktop Viewport / iPhone 17 Portrait Viewport with Internal Scroll */}
          <div className="aspect-[393/852] max-h-[80svh] w-full overflow-hidden rounded-[26px] md:aspect-video md:max-h-none md:rounded-2xl">
            <NestSmsDashboard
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
              className="h-full rounded-[26px] md:rounded-2xl"
            />
          </div>

          {/* Mobile iPhone Home Indicator */}
          <div aria-hidden="true" className="mt-2 flex justify-center pb-0.5 md:hidden">
            <span className="h-1 w-28 rounded-full bg-slate-900/80" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
