import Image from "next/image";
import { Text } from "@/components/common/layout";
import StepTimeline from "@/components/reusable/StepTimeline";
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
  // Several videos, or one with its own title/description, are shown as numbered steps.
  const asSteps = videos.length > 1 || Boolean(videos[0]?.title || videos[0]?.description);

  const labelFor = (item: GettingStartedVideoItem, index: number) =>
    item.title ??
    (videos.length > 1
      ? `${cleanTitle} demonstration video ${index + 1}`
      : `${cleanTitle} demonstration video`);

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
      ) : asSteps ? (
        <StepTimeline
          className="pb-4 sm:pb-6"
          steps={videos.map((item, index) => ({
            id: item.src,
            title: item.title,
            description: item.description,
            content: <FeatureVideoPlayer src={item.src} label={labelFor(item, index)} />,
          }))}
        />
      ) : (
        videos[0] && <FeatureVideoPlayer src={videos[0].src} label={labelFor(videos[0], 0)} />
      )}
    </section>
  );
}
