import Image from "next/image";
import Link from "next/link";
import { Text } from "@/components/common/layout";
import type { CARDS } from "@/constants/home";
import { cn } from "@/lib/utils";

type CardData = (typeof CARDS)[number];

interface FeatureCardContentProps {
  data: CardData;
  index: number;
}

export function FeatureCardContent({ data, index }: FeatureCardContentProps) {
  const alt = index % 2 !== 0;

  return (
    <div
      className={`relative grid w-full grid-cols-1 items-center gap-8 rounded-[22px] md:grid-cols-[1.05fr_0.95fr] ${
        alt
          ? "bg-[linear-gradient(180deg,#AACEFF_-34.5%,#FFF8EB_99.95%)]"
          : "bg-[#0284C7] text-white"
      } min-h-100 overflow-hidden text-left 2xl:min-h-110`}
    >
      {/* Left Content */}
      <div className="p-4 md:p-6 2xl:p-8">
        <span
          className={`mb-4 inline-block rounded-full border-[1.4px] px-4 pt-1.5 pb-1 text-[14px] font-medium ${
            index % 2 === 0 ? "border-white text-white" : "border-[#1a2540] text-[#1a2540]"
          }`}
        >
          {data.tag}
        </span>

        <Text
          as="h3"
          variant="heading3"
          className={`mb-4 max-w-105 lg:text-[30px]! ${
            index % 2 === 0 ? "text-white" : "text-black"
          } leading-[1.18] font-semibold!`}
        >
          {data.title}
        </Text>

        <p className="leading- mb-6 max-w-120 text-lg! font-medium">{data.desc}</p>

        <Link
          href="#"
          className={`mt-auto hidden w-full rounded-[10px] px-7 py-2.5 text-center text-sm font-medium no-underline lg:inline-block ${
            index % 2 === 0
              ? "bg-white text-[#0284C7] hover:bg-[#f0f0f0]"
              : "bg-[#0284C7] text-white hover:bg-[#0269b3]"
          }`}
        >
          {data.cta}
        </Link>
      </div>

      {/* Phone Mockup */}
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center border-l lg:ml-8",
          index % 2 == 0 ? "border-[#D1D5DB]/30" : "border-[#0066FF]/10",
        )}
      >
        <div
          className={cn(
            "absolute top-0 bottom-0 left-1/2 border-r",
            index % 2 == 0 ? "border-[#D1D5DB]/30" : "border-[#0066FF]/10",
          )}
        />
        <div
          className={cn(
            "absolute top-[24.5%] right-0 left-0 border-t border-[#0066FF]/10",
            index % 2 == 0 ? "border-[#D1D5DB]/30" : "border-[#0066FF]/10",
          )}
        />
        <div
          className={cn(
            "absolute top-[74.5%] right-0 left-0 border-t border-[#0066FF]/10",
            index % 2 == 0 ? "border-[#D1D5DB]/30" : "border-[#0066FF]/10",
          )}
        />

        <div className="relative mt-1.5 flex h-80 w-45 flex-col items-center rounded-[24px] bg-[#0e1320] px-4 py-5 shadow md:mt-0 md:h-87.5 md:w-48">
          <div className="flex size-12 items-center justify-center rounded-full bg-[#949ba5]">
            <Image
              src="/images/shared/icons/user.svg"
              alt="NN_ALERT"
              width={90}
              height={90}
              className="size-12"
            />
          </div>

          <div className="-mt-1 rounded-full bg-white/8 px-3 py-1 text-[11px] font-bold tracking-wider text-[#e8eaf1]">
            {data.sender}
          </div>

          <div className="mt-auto mb-3 pt-1 text-[10.5px] text-[#6b7180]">{data.time}</div>

          <div className="self-start rounded-xl bg-[#e9ebf2] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#1a2540] shadow-[0_4px_10px_rgba(0,0,0,0.25)]">
            {data.msg}
          </div>
        </div>
      </div>
    </div>
  );
}
