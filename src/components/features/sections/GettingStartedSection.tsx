import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import type { GettingStartedData } from "../types";

interface GettingStartedSectionProps {
  data: GettingStartedData;
}

export function GettingStartedSection({ data }: GettingStartedSectionProps) {
  return (
    <section className="flex flex-col gap-10 ">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <Text
          as="h3"
          variant="heading2"
          weight="bold"
          className="whitespace-pre-line text-slate-900 md:w-1/2"
        >
          {data.title}
        </Text>
        <Text variant="paragraphMedium" className="text-slate-600 md:w-1/3">
          {data.description}
        </Text>
      </div>

      {/* Video Placeholder */}
      <div className="group relative flex aspect-video w-full cursor-pointer items-center justify-center rounded-2xl bg-[#f0f2f5] transition-colors hover:bg-[#e4e7ec]">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <Icon name="lucide:play" className="ml-1 h-8 w-8 text-slate-400" />
        </div>
      </div>
    </section>
  );
}
