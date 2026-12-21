"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Palette } from "lucide-react";
import { Container, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF } from "@/constants/navbar";
import { cn } from "@/lib/utils";
import { ReadinessChecklistDialog } from "./ReadinessChecklistDialog";
import { AccountAccessStage } from "./stages/AccountAccessStage";
import { DomainDnsStage } from "./stages/DomainDnsStage";
import { RebrandingStage } from "./stages/RebrandingStage";
import { WalletClientsStage } from "./stages/WalletClientsStage";
import { RESELLER_STAGES, type ResellerStageId, type ResellerStageItem } from "./steps-data";
import { ThemeStudioModal } from "./ThemeStudioModal";
import "./reseller-steps.css";

function renderStageContent(stageId: ResellerStageId, onOpenStudio: () => void) {
  switch (stageId) {
    case "account-access":
      return <AccountAccessStage />;
    case "domain-dns":
      return <DomainDnsStage />;
    case "rebranding-smtp":
      return <RebrandingStage onOpenStudio={onOpenStudio} />;
    case "wallet-clients":
      return <WalletClientsStage />;
  }
}

function StageCopyBlock({ stage }: { stage: ResellerStageItem }) {
  return (
    <div className="space-y-3">
      <span className="text-primary block text-sm font-bold tracking-wide tabular-nums">
        STEP {stage.number}
      </span>
      <Text
        as="h3"
        variant="heading3"
        weight="bold"
        className="text-slate-900 lg:whitespace-nowrap"
      >
        {stage.title}
      </Text>
      <Text variant="paragraphMedium" className="max-w-lg leading-relaxed text-slate-600">
        {stage.description}
      </Text>
      <p className="max-w-sm text-sm font-medium text-slate-500">{stage.note}</p>
    </div>
  );
}

/**
 * Surendra-inspired pinned horizontal reseller onboarding journey on desktop (`lg+`)
 * and vertical stem timeline on mobile/tablet (`< lg`), using website Geist & Bricolage fonts.
 */
export default function ResellerOnboardingSteps() {
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  const handleCloseChecklist = useCallback(() => setIsChecklistOpen(false), []);
  const handleOpenStudio = useCallback(() => setIsStudioOpen(true), []);
  const handleCloseStudio = useCallback(() => setIsStudioOpen(false), []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const pinElement = desktopPinRef.current;
    const viewportElement = viewportRef.current;
    const trackElement = trackRef.current;
    if (!pinElement || !viewportElement || !trackElement) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function initHorizontalJourney() {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      const gsap = gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;
      gsap.registerPlugin(ScrollTrigger);

      const matchMedia = gsap.matchMedia();

      matchMedia.add("(min-width: 1024px)", () => {
        const getScrollDistance = () =>
          Math.max(0, trackElement!.scrollWidth - viewportElement!.clientWidth);

        gsap.set(trackElement, { x: 0 });
        if (lineFillRef.current) {
          gsap.set(lineFillRef.current, { scaleX: 0 });
        }

        // A scrubbed tween eases the track toward the scroll position (scrub: 1 = 1s catch-up),
        // instead of jumping with every scroll event. The empty tween at the end holds the last
        // stage on screen briefly before the pin releases.
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinElement,
            pin: true,
            start: "top top",
            end: () => `+=${Math.max(900, getScrollDistance() + 260)}`,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIndex = Math.min(
                RESELLER_STAGES.length - 1,
                Math.floor(Math.min(self.progress * 1.06, 1) * RESELLER_STAGES.length),
              );
              setActiveStageIndex((current) => (current === nextIndex ? current : nextIndex));
            },
          },
        });
        timeline.to(trackElement, { x: () => -getScrollDistance(), duration: 1 }, 0);
        if (lineFillRef.current) {
          timeline.to(lineFillRef.current, { scaleX: 1, duration: 1 }, 0);
        }
        timeline.to({}, { duration: 0.06 });
        return () => {
          timeline.kill();
          gsap.set(trackElement, { x: 0, clearProps: "transform" });
          if (lineFillRef.current) {
            gsap.set(lineFillRef.current, { scaleX: 1, clearProps: "transform" });
          }
        };
      });

      cleanup = () => {
        matchMedia.revert();
      };
    }

    void initHorizontalJourney();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="reseller-onboarding-heading"
      className="relative bg-white font-sans"
    >
      {/* ── DESKTOP (lg+): Pinned Horizontal Journey (Surendra-style) ──────── */}
      <div
        ref={desktopPinRef}
        className="hidden lg:relative lg:flex lg:max-h-svh lg:flex-col lg:justify-between lg:gap-10 lg:overflow-hidden lg:pt-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {prefersReducedMotion ? (
            <Image
              src="/images/home/video_placeholder.avif"
              alt=""
              fill
              sizes="100vw"
              className="scale-105 object-cover opacity-80 blur-xl"
            />
          ) : (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/home/video_placeholder.avif"
              src="/video/vdo.mp4"
              className="h-full w-full scale-105 object-cover opacity-80 blur-xl"
            />
          )}
          <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-white to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent" />
        </div>

        {/* Top Header */}
        <Container className="relative z-10 shrink-0">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-4xl space-y-1.5 lg:mb-4">
              <Text
                id="reseller-onboarding-heading"
                as="h2"
                variant="heading2"
                weight="bold"
                className="text-slate-900"
              >
                Become a Nest SMS Reseller
              </Text>
              <Text variant="paragraphLarge" className="text-slate-600">
                Four simple steps from sign-up to launching your branded SMS portal.
              </Text>
            </div>

            {/* <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsChecklistOpen(true)}
                className="hover:border-primary/40 hover:text-primary inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors"
              >
                <ClipboardCheck className="text-primary size-4" aria-hidden="true" />
                Checklist (6)
              </button>
              <button
                type="button"
                onClick={handleOpenStudio}
                className="bg-primary/10 text-primary hover:bg-primary/15 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
              >
                <Palette className="size-4" aria-hidden="true" />
                Open Theme Studio
              </button>
            </div> */}
          </div>

          {/* Step Progress Indicator Strip */}
          {/* <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              {RESELLER_STAGES.map((stage, index) => (
                <span
                  key={stage.id}
                  className={cn(
                    "transition-colors",
                    index <= activeStageIndex ? "text-primary font-semibold" : "text-slate-400",
                  )}
                >
                  {stage.number} · {stage.title}
                </span>
              ))}
            </div>
            <span className="shrink-0">Scroll to move along the journey →</span>
          </div> */}
        </Container>

        {/* Horizontal Scroll Track */}
        <div
          ref={viewportRef}
          className={cn(
            "reseller-viewport relative z-10 flex flex-1 items-start",
            prefersReducedMotion ? "overflow-x-auto" : "overflow-hidden",
          )}
        >
          <div
            ref={trackRef}
            className="reseller-track relative flex w-max items-center gap-64 xl:gap-80 2xl:gap-96"
          >
            {/* Horizontal Centerline Spine */}
            <div
              aria-hidden="true"
              className="reseller-spine pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center"
            >
              <span className="bg-primary size-2.5 shrink-0 rounded-full" />
              <div className="relative h-[2px] flex-1 bg-slate-200">
                <div ref={lineFillRef} className="bg-primary h-full w-full origin-left" />
              </div>
            </div>

            {RESELLER_STAGES.map((stage, index) => {
              const isCopyTop = index % 2 === 0;

              const copy = (
                <div
                  className={cn(
                    "flex h-76 flex-col pl-12",
                    isCopyTop ? "justify-start" : "justify-end",
                  )}
                >
                  <StageCopyBlock stage={stage} />
                </div>
              );

              return (
                <article
                  key={stage.id}
                  className="relative flex h-full shrink-0 items-center gap-24 xl:gap-32"
                >
                  {/* Copy column: stem from the spine to the copy, which sits above or below it */}
                  <div className="relative grid w-[400px] grid-rows-2 xl:w-[440px] 2xl:w-[480px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 flex flex-col items-center"
                    >
                      <div
                        className={cn(
                          "w-[2px] flex-1",
                          isCopyTop ? "bg-primary/45" : "bg-transparent",
                        )}
                      />
                      <span className="bg-primary relative z-10 size-3.5 rounded-full" />
                      <div
                        className={cn(
                          "w-[2px] flex-1",
                          isCopyTop ? "bg-transparent" : "bg-primary/45",
                        )}
                      />
                    </div>
                    {isCopyTop ? copy : <div className="h-76" />}
                    {isCopyTop ? <div className="h-76" /> : copy}
                  </div>

                  {/* Demo column: opaque card blocks the spine cleanly at its edges */}
                  <div
                    className={cn(
                      "relative z-10",
                      stage.id === "rebranding-smtp"
                        ? "w-[840px] xl:w-[960px] 2xl:w-[1040px]"
                        : "w-[660px] xl:w-[740px] 2xl:w-[780px]",
                    )}
                  >
                    {renderStageContent(stage.id, handleOpenStudio)}
                  </div>
                </article>
              );
            })}

            {/* End of Journey CTA Block */}
            <div className="relative z-10 ml-40 flex w-[400px] shrink-0 flex-col justify-center gap-5 rounded-[2rem] border border-blue-100/90 bg-linear-to-b from-[#EAF2FE] to-[#F8FAFC] p-9 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] xl:w-[420px] xl:p-10">
              <span className="text-primary text-sm font-bold uppercase">Ready to launch?</span>
              <Text as="h3" variant="heading3" weight="bold" className="text-gray-900">
                Start your SMS portal today
              </Text>
              <Text variant="paragraphMedium" className="text-slate-600">
                Sign up now or call our team to get started.
              </Text>
              <div className="flex flex-col gap-3 pt-1">
                <Link
                  href="https://myaccount.nestsms.com/register"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-primary-gradient hover:bg-primary-gradient-hover h-12 w-full rounded-xl text-sm font-semibold text-white">
                    Create Your Account
                    <ArrowRight className="ml-1.5 size-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href={PHONE_HREF} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="ghost"
                    className="h-12 w-full rounded-xl border-transparent bg-white/30 text-sm font-semibold text-slate-800 ring-1 ring-slate-300/70 backdrop-blur-lg backdrop-saturate-150 hover:bg-white/45"
                  >
                    <Image
                      src="/images/shared/social/whatsapp.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="mr-1 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    {PHONE_DISPLAY}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE & TABLET (< lg): Vertical Stem Timeline ─────────────────── */}
      <div className="relative overflow-hidden lg:hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/home/video_placeholder.avif"
            alt=""
            fill
            sizes="100vw"
            className="scale-105 object-cover opacity-75 blur-xl"
          />
          <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent" />
        </div>

        <Container className="relative z-10 py-16 sm:py-24">
          <div className="mb-12 space-y-3.5">
            <Text as="h2" variant="heading2" weight="bold" className="text-slate-900">
              How to Become a Nest SMS Reseller
            </Text>
            <Text variant="paragraphLarge" className="text-slate-600">
              Four simple steps from sign-up to launching your branded SMS portal.
            </Text>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsChecklistOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
              >
                <ClipboardCheck className="text-primary size-4" aria-hidden="true" />
                Checklist (6)
              </button>
              <button
                type="button"
                onClick={handleOpenStudio}
                className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
              >
                <Palette className="size-4" aria-hidden="true" />
                Open Theme Studio
              </button>
            </div>
          </div>

          <ol className="relative space-y-32 border-l-2 border-slate-200 pl-6 sm:pl-8">
            {RESELLER_STAGES.map((stage) => (
              <li key={stage.id} className="relative space-y-5">
                <span
                  aria-hidden="true"
                  className="bg-primary absolute top-1.5 -left-[31px] size-3 rounded-full sm:-left-[39px]"
                />
                <StageCopyBlock stage={stage} />
                {renderStageContent(stage.id, handleOpenStudio)}
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="https://myaccount.nestsms.com/register"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-primary-gradient hover:bg-primary-gradient-hover h-12 rounded-xl px-6 text-sm font-semibold text-white">
                Create Your Account
                <ArrowRight className="ml-1.5 size-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href={PHONE_HREF} target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                className="h-12 rounded-xl border-transparent bg-white/30 px-6 text-sm font-semibold text-slate-800 ring-1 ring-slate-300/70 backdrop-blur-lg backdrop-saturate-150 hover:bg-white/45"
              >
                <Image
                  src="/images/shared/social/whatsapp.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mr-1 size-5 shrink-0"
                  aria-hidden="true"
                />
                {PHONE_DISPLAY}
              </Button>
            </Link>
          </div>
        </Container>
      </div>

      <ReadinessChecklistDialog isOpen={isChecklistOpen} onClose={handleCloseChecklist} />
      <ThemeStudioModal isOpen={isStudioOpen} onClose={handleCloseStudio} />
    </section>
  );
}
