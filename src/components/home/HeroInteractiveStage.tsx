"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  Activity,
  FileText,
  IdCard,
  LayoutGrid,
  Lock,
  Radio,
  Send,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import NestSmsDashboard, {
  type ClientDashboardView,
  type DashboardPortal,
  type DashboardView,
} from "@/components/ui/nest-sms-dashboard";
import { EASE_OUT } from "@/components/ui/nest-sms-dashboard/MotionPrimitives";
import { cn } from "@/lib/utils";

interface PerspectiveTab<T extends string> {
  id: T;
  label: string;
  icon: LucideIcon;
}

const ADMIN_PERSPECTIVE_TABS: PerspectiveTab<DashboardView>[] = [
  { id: "dashboard", label: "Overview Dashboard", icon: LayoutGrid },
  { id: "live-messages", label: "Live Messages", icon: Radio },
  { id: "routes", label: "Route Health", icon: Activity },
  { id: "clients", label: "Client Accounts", icon: Users },
];

const CLIENT_PERSPECTIVE_TABS: PerspectiveTab<ClientDashboardView>[] = [
  { id: "dashboard", label: "Overview Dashboard", icon: LayoutGrid },
  { id: "send-sms", label: "Send SMS", icon: Send },
  { id: "routes", label: "Sender IDs", icon: IdCard },
  { id: "templates", label: "Templates", icon: FileText },
];

export default function HeroInteractiveStage() {
  const [portalMode, setPortalMode] = useState<DashboardPortal>("admin");
  const [adminView, setAdminView] = useState<DashboardView>("dashboard");
  const [clientView, setClientView] = useState<ClientDashboardView>("dashboard");

  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  const isClientPortal = portalMode === "client";
  const activeTabs = isClientPortal ? CLIENT_PERSPECTIVE_TABS : ADMIN_PERSPECTIVE_TABS;
  const activeTabId = isClientPortal ? clientView : adminView;

  const tabDomId = (viewId: string) => `${baseId}-${portalMode}-tab-${viewId}`;

  const selectPerspectiveTab = (nextId: string) => {
    if (isClientPortal) {
      setClientView(nextId as ClientDashboardView);
    } else {
      setAdminView(nextId as DashboardView);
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
    if (nextPortal === "admin") {
      setAdminView("dashboard");
    } else {
      setClientView("dashboard");
    }
  };

  return (
    <div className="relative mx-auto mt-10 w-full max-w-[1380px] px-3 sm:mt-12 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-col items-center justify-center gap-3 lg:flex-row lg:justify-between">
        {/* Prominent Admin ↔ Client Portal Switch */}
        <div
          role="group"
          aria-label="Switch dashboard portal"
          className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 p-1 shadow-sm backdrop-blur-md"
        >
          <button
            type="button"
            aria-pressed={portalMode === "admin"}
            onClick={() => handlePortalSwitch("admin")}
            className={cn(
              "focus-visible:outline-primary relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 sm:text-[13px]",
              portalMode === "admin" ? "text-white" : "text-slate-600 hover:text-slate-900",
            )}
          >
            {portalMode === "admin" ? (
              <motion.span
                layoutId="hero-portal-switch-pill"
                aria-hidden="true"
                transition={{ type: "spring", bounce: 0, duration: 0.38 }}
                className="absolute inset-0 -z-10 rounded-full bg-slate-900 shadow-xs"
              />
            ) : null}
            <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Admin Dashboard</span>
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
              : "Explore Nest SMS admin portal views"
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
          className="overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/85 p-1.5 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.22)] backdrop-blur-sm sm:p-2"
        >
          <div className="mb-1.5 flex items-center justify-between gap-3 rounded-t-2xl border border-slate-200/70 bg-slate-50/90 px-3 py-2 sm:px-4">
            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-500 shadow-2xs">
              <Lock className="size-3 text-emerald-600" aria-hidden="true" />
              <span className="truncate">
                {isClientPortal
                  ? "myaccount.nestsms.com/dashboard"
                  : "myaccount.nestsms.com/admin/dashboard"}
              </span>
            </div>

            <span className="bg-primary/10 text-primary ring-primary/20 hidden items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 sm:inline-flex">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
              />
              {isClientPortal ? "Client View" : "Admin View"}
            </span>
          </div>

          <NestSmsDashboard
            portalMode={portalMode}
            onPortalModeChange={handlePortalSwitch}
            activeView={adminView}
            onViewChange={setAdminView}
            clientView={clientView}
            onClientViewChange={setClientView}
          />
        </div>
      </motion.div>
    </div>
  );
}
