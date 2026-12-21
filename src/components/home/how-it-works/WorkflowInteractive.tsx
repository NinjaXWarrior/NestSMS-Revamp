"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

type TabId = "upload" | "compose" | "sent";

interface Feature {
  title: string;
  icon?: string;
  description: string;
}

interface WorkflowData {
  id: TabId;
  tabLabel: string;
  tabIcon: string;
  title: string;
  description: string;
  subFeatures: Feature[];
}

interface WorkflowInteractiveProps {
  data: WorkflowData[];
}

// Silent product demos, self-hosted (1600px, 30fps, no audio): they autoplay muted and loop the tabs.
// The poster is each video's first frame, so nothing jumps when playback starts.
const LOCAL_VIDEOS: Record<TabId, { src: string; poster: string }> = {
  upload: {
    src: "/video/how-it-works/upload-contacts.mp4",
    poster: "/images/home/workflow/upload-contacts.jpg",
  },
  compose: {
    src: "/video/how-it-works/compose-message.mp4",
    poster: "/images/home/workflow/compose-message.jpg",
  },
  sent: {
    src: "/video/how-it-works/send-bulk-sms.mp4",
    poster: "/images/home/workflow/sent.jpg",
  },
};

export default function WorkflowInteractive({ data }: WorkflowInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  // Bumped on every tab click so re-clicking the active tab restarts it too.
  const [cycle, setCycle] = useState(0);
  const [inView, setInView] = useState(false);
  // Sticky: once the section has come near, keep the posters loaded.
  const [near, setNear] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const next = useCallback(() => setActiveIndex((prev) => (prev + 1) % data.length), [data.length]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const root = rootRef.current;
    if (!root) return () => mq.removeEventListener("change", sync);
    // Only play (and download) the videos while the section is near the screen.
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      {
        rootMargin: "100px",
      },
    );
    io.observe(root);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  // Play the active tab's video from the start; pause the others.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (v && i !== activeIndex) v.pause();
    });
    const video = videoRefs.current[activeIndex];
    if (!video || !inView) return;
    video.currentTime = 0;
    if (reducedMotion) return; // poster only; clicking opens the video in a new tab
    void video.play().catch(() => {});
  }, [activeIndex, inView, reducedMotion, cycle]);

  const handleManualClick = (index: number) => {
    setActiveIndex(index);
    setCycle((c) => c + 1);
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Bulk SMS workflow steps"
        className="mx-auto mb-8 grid w-full max-w-md grid-cols-3 gap-1 rounded-xl bg-white/55 p-1.5 shadow-xs ring-1 ring-white/80 backdrop-blur-md sm:flex sm:w-fit sm:max-w-full sm:items-center sm:justify-center md:mb-12 lg:mb-14"
      >
        {data.map((tab, index) => {
          const isActive = activeIndex === index;
          const [firstWord, ...restWords] = tab.tabLabel.split(" ");
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleManualClick(index)}
              className={cn(
                "relative flex min-w-0 items-center justify-center gap-1.5 overflow-hidden rounded-lg! px-2 py-2.5 shadow-none! transition-all duration-300 sm:gap-2 sm:px-5 lg:px-6",
                isActive
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:bg-white/50 hover:text-slate-900",
              )}
            >
              <Icon name={tab.tabIcon} className="relative z-10 size-3.5 shrink-0 sm:size-4" />
              <Text
                as="span"
                variant="labelMedium"
                weight="semibold"
                className="relative z-10 truncate text-current"
              >
                {firstWord}
                {restWords.length > 0 && (
                  <span className="hidden sm:inline"> {restWords.join(" ")}</span>
                )}
                {tab.id === "sent" && <span className="sm:hidden"> SMS</span>}
              </Text>
            </button>
          );
        })}
      </div>

      {/* Panels share a single grid cell so the container sizes to the tallest panel at every
          breakpoint without layout shift or clipped content. */}
      <div ref={rootRef} className="grid w-full grid-cols-1">
        {data.map((tab, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={tab.id}
              role="tabpanel"
              aria-hidden={!isActive}
              className={cn(
                "col-start-1 row-start-1 grid w-full grid-cols-1 items-center gap-8 transition-[opacity,transform,visibility] duration-500 ease-out sm:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-6",
                isActive
                  ? "visible relative z-10 translate-y-0 opacity-100 delay-75"
                  : "pointer-events-none invisible translate-y-3 opacity-0",
              )}
            >
              {/* Left Column: Text & Features */}
              <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
                {/* Main Feature Header */}
                <div className="flex flex-col gap-2.5">
                  <Text
                    as="h3"
                    variant="heading3"
                    weight="bold"
                    className="tracking-tight text-slate-900"
                  >
                    {tab.title}
                  </Text>
                  <Text
                    variant="paragraphMedium"
                    className="max-w-2xl leading-relaxed text-slate-700 lg:max-w-none"
                  >
                    {tab.description}
                  </Text>
                </div>

                {/* Sub-features List */}
                <div className="flex flex-col gap-3">
                  {tab.subFeatures.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-xl p-3.5 sm:gap-4 sm:px-4.5 sm:py-4"
                    >
                      {/* Icon */}
                      <div className="bg-primary/10 text-primary ring-primary/15 mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg ring-1 sm:size-11 sm:rounded-xl">
                        {feature.icon ? (
                          <Icon name={feature.icon} className="size-5" />
                        ) : (
                          <div className="size-5 rounded-sm" />
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <Text
                          as="h4"
                          variant="paragraphLarge"
                          weight="semibold"
                          className="leading-snug text-slate-900"
                        >
                          {feature.title}
                        </Text>
                        <Text
                          variant="paragraphSmall"
                          className="leading-relaxed text-slate-600 sm:text-[15px]"
                        >
                          {feature.description}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Video, framed at its own 16:9 so there are no bars */}
              <div className="min-w-0">
                <div className="rounded-2xl bg-white/60 p-1.5 shadow-[0_24px_48px_-24px_rgb(15_23_42/0.3),inset_0_1px_0_rgb(255_255_255/0.9)] ring-1 ring-white/85 backdrop-blur-md">
                  <a
                    href={LOCAL_VIDEOS[tab.id].src}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? undefined : -1}
                    aria-label={`Open the ${tab.title} video in a new tab`}
                    className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-white ring-1 ring-slate-900/10"
                  >
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      src={LOCAL_VIDEOS[tab.id].src}
                      // Posters download even with preload="none", so hold them until the section is near.
                      poster={near ? LOCAL_VIDEOS[tab.id].poster : undefined}
                      muted
                      playsInline
                      preload="none"
                      onEnded={isActive ? next : undefined}
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    {/* Hint that the video opens full-size in a new tab */}
                    <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md bg-slate-900/75 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Icon name="lucide:external-link" className="size-3.5" />
                      Open in new tab
                    </span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
