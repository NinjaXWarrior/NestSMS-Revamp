import { Text } from "@/components/common/layout";
import type { GettingStartedData } from "../types";

interface GettingStartedSectionProps {
  data: GettingStartedData;
}

export function GettingStartedSection({ data }: GettingStartedSectionProps) {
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

      <video
        src={data.video}
        controls
        preload="none"
        playsInline
        poster="/images/features/poster.png"
        aria-label={`${data.title} demonstration video`}
        className="aspect-video w-full rounded-[7px] bg-[#f0f2f5] object-cover"
      />
    </section>
  );
}
