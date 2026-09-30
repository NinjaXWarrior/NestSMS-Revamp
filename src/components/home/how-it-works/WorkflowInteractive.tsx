"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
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

const WORKFLOW_VIDEOS: Record<TabId, string> = {
  upload: "1y8bO8_fD912mIrvDU88lhy3Hslc2F5ZZ",
  compose: "1bf9DV0LPgbpb8UhDtoFlFbm66s3vZePD",
  sent: "1BPwNKtBzCMxZSHgQrlhLzVz2guL54lGK",
};

const WORKFLOW_THUMBNAILS: Record<TabId, string> = {
  upload: "/images/home/workflow/upload.jpg",
  compose: "/images/home/workflow/compose.jpg",
  sent: "/images/home/workflow/sent.jpg",
};

export default function WorkflowInteractive({ data }: WorkflowInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % data.length);
    }, 7000);
  }, [data.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const handleManualClick = (index: number) => {
    setActiveIndex(index);
    setPlayingIndex(null);
    // Restart timer on manual click
    startTimer();
  };

  const handlePlayClick = (index: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPlayingIndex(index);
  };

  return (
    <>
      <style>{`
        @keyframes fillProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      <div className="mx-auto mb-6 flex w-fit max-w-full items-center justify-center rounded-md bg-white/35 p-1 ring-slate-900/5 md:mb-14">
        {data.map((tab, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleManualClick(index)}
              className={cn(
                "relative flex items-center gap-2 overflow-hidden rounded-[6px]! px-4 py-2.5 shadow-none! transition-all duration-300 focus:outline-none sm:px-6",
                isActive
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:bg-white/50 hover:text-slate-900",
              )}
            >
              {/* Progress Bar Background */}
              {isActive && (
                <div
                  className="bg-primary pointer-events-none absolute bottom-0 left-0 h-0.5"
                  style={{ animation: "fillProgress 7s linear forwards" }}
                />
              )}

              <Icon name={tab.tabIcon} className="relative z-10 h-4 w-4" />
              <Text variant="labelMedium" weight="semibold" className="inherit relative z-10">
                {tab.tabLabel.split(" ")[0]}{" "}
                <span className="hidden sm:inline-flex">{tab.tabLabel.split(" ")[1]}</span>
                {index == 2 && <span className="sm:hidden">SMS</span>}
              </Text>
            </button>
          );
        })}
      </div>

      {/* Mobile content stays in normal flow so the video cannot be clipped.
          Desktop panels are layered for the animated tab transition. */}
      <div className="relative mx-auto max-w-[1300px] lg:min-h-125">
        {data.map((tab, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={tab.id}
              className={cn(
                "w-full grid-cols-1 gap-12 transition-all duration-700 ease-in-out lg:absolute lg:inset-0 lg:grid lg:grid-cols-2 lg:gap-16",
                isActive
                  ? "relative z-10 grid translate-y-0 opacity-100 delay-100"
                  : "pointer-events-none hidden translate-y-4 opacity-0 lg:grid",
              )}
            >
              {/* Left Column: Text & Features */}
              <div className="flex h-full flex-col gap-10">
                {/* Main Feature Header */}
                <div className="flex flex-col gap-3">
                  <Text as="h3" variant="heading3" weight="semibold" className="text-slate-900">
                    {tab.title}
                  </Text>
                  <Text
                    variant="paragraphMedium"
                    className="max-w-lg leading-relaxed text-slate-600"
                  >
                    {tab.description}
                  </Text>
                </div>

                {/* Sub-features List */}
                <div className="flex flex-col gap-8">
                  {tab.subFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="text-primary mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-sm bg-white sm:rounded-lg">
                        {feature.icon ? (
                          <Icon name={feature.icon} className="h-5 w-5" />
                        ) : (
                          <div className="size-5 rounded-sm" />
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Text
                          variant="paragraphMedium"
                          weight="semibold"
                          className="text-xl! text-slate-900"
                        >
                          {feature.title}
                        </Text>
                        <Text
                          variant="paragraphSmall"
                          className="text-base! leading-relaxed text-slate-600"
                        >
                          {feature.description}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Video */}
              <div className="flex h-full w-full items-center justify-center lg:justify-end lg:pb-12">
                <div className="group relative flex aspect-4/3 max-h-100 w-full items-center justify-center overflow-hidden rounded-sm bg-white ring-1 ring-black/5 transition-transform duration-500 lg:aspect-square xl:aspect-4/3">
                  {playingIndex === index ? (
                    <iframe
                      src={`https://drive.google.com/file/d/${WORKFLOW_VIDEOS[tab.id]}/preview`}
                      title={`${tab.title} demonstration video`}
                      className="absolute inset-0 h-full w-full border-0"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlayClick(index)}
                      className="absolute inset-0 h-full w-full cursor-pointer border-0 p-0"
                      aria-label={`Play ${tab.title} demonstration video`}
                    >
                      <Image
                        src={WORKFLOW_THUMBNAILS[tab.id]}
                        alt=""
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover object-center"
                      />
                      <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
                      <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <Icon
                          name="lucide:play"
                          className="ml-1 h-6 w-6 text-slate-600"
                          fill="currentColor"
                        />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
