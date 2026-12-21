import Image from "next/image";
import { Text } from "@/components/common/layout";
import { FeatureVideoPlayer } from "../shared/FeatureVideoPlayer";
import type { GettingStartedData, GettingStartedVideoItem } from "../types";

interface GettingStartedSectionProps {
  data: GettingStartedData;
}

export function GettingStartedSection({ data }: GettingStartedSectionProps) {
  const rawVideos = Array.isArray(data.video) ? data.video : [data.video];
  const videos: GettingStartedVideoItem[] = rawVideos.map((entry) =>
    typeof entry === "string" ? { src: entry } : entry,
  );
  const cleanTitle = data.title.trim();

  const renderVideoItem = (item: GettingStartedVideoItem, index: number) => {
    const label =
      item.title ??
      (videos.length > 1
        ? `${cleanTitle} demonstration video ${index + 1}`
        : `${cleanTitle} demonstration video`);

    const player = <FeatureVideoPlayer src={item.src} label={label} />;

    if (item.title || item.description) {
      return (
        <div
          key={item.src}
          className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 sm:p-6 lg:p-7"
        >
          <div className="flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="bg-primary/10 text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-semibold tabular-nums sm:size-8"
            >
              {index + 1}
            </span>
            <div className="space-y-1.5">
              {item.title && (
                <Text
                  as="h4"
                  variant="heading4"
                  weight="semibold"
                  className="text-lg! font-semibold text-[#1F2937] lg:text-xl!"
                >
                  {item.title}
                </Text>
              )}
              {item.description && (
                <Text
                  variant="paragraphSmall"
                  className="max-w-3xl text-base! leading-relaxed text-[#374151]"
                >
                  {item.description}
                </Text>
              )}
            </div>
          </div>
          {player}
        </div>
      );
    }

    return <FeatureVideoPlayer key={item.src} src={item.src} label={label} />;
  };

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <Text
          as="h3"
          variant="heading4"
          weight="semibold"
          className="whitespace-pre-line text-slate-900 lg:w-1/2 lg:text-2xl!"
        >
          {data.title}
        </Text>
        <Text variant="paragraphMedium" className="font-medium text-[#1F2937] lg:w-1/2">
          {data.description}
        </Text>
      </div>

      {data.image ? (
        <Image
          src={data.image}
          alt={`${cleanTitle} dashboard preview`}
          width={2560}
          height={1440}
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="aspect-video h-auto w-full rounded-xl ring-1 ring-slate-200/80"
        />
      ) : videos.length > 1 ? (
        <div className="flex flex-col gap-6 pb-4 sm:gap-8 sm:pb-6">
          {videos.map((item, index) => renderVideoItem(item, index))}
        </div>
      ) : (
        videos[0] && renderVideoItem(videos[0], 0)
      )}
    </section>
  );
}
