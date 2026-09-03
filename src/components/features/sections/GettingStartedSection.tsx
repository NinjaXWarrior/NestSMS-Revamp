"use client";

// Required if using Next.js App Router and this component is not already inside a client boundary
import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import type { GettingStartedData } from "../types";

interface GettingStartedSectionProps {
  data: GettingStartedData;
}

export function GettingStartedSection({ data }: GettingStartedSectionProps) {
  const [loadVideo, setLoadVideo] = useState(false);

  const handlePlayClick = () => {
    setLoadVideo(true);
  };

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Text
          as="h3"
          variant="heading4"
          weight="semibold"
          className="max-w-xs whitespace-pre-line text-slate-900 md:w-1/2 lg:text-2xl!"
        >
          {data.title}
        </Text>
        <Text variant="paragraphMedium" className="font-medium text-[#1F2937] md:w-1/2">
          {data.description}
        </Text>
      </div>

      {/* Video container */}
      <div className="group relative aspect-video w-full overflow-hidden rounded-[7px] bg-[#f0f2f5]">
        {!loadVideo ? (
          // Poster + play button (video not loaded yet)
          <button
            type="button"
            onClick={handlePlayClick}
            className="absolute inset-0 h-full w-full cursor-pointer border-0 bg-transparent p-0"
            aria-label="Play video"
          >
            <div className="relative h-full w-full">
              <Image
                src="/images/features/poster.png"
                alt="Video placeholder"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Play button overlay (optional, can be just icon) */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-white/80 shadow-lg backdrop-blur-sm transition-transform group-hover:scale-110 lg:size-14">
                  <Icon name="lucide:play" className="text-gray-500" />
                </div>
              </div>
            </div>
          </button>
        ) : (
          // Video element (loaded and playing on click)
          <video
            src={data.video}
            controls
            autoPlay
            poster="/images/features/poster.png"
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </section>
  );
}
