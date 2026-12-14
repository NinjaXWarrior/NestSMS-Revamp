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
      className={`relative mx-auto grid w-full grid-cols-1 items-center gap-8 rounded-[5px] md:grid-cols-[1.05fr_0.95fr] ${
        alt
          ? "bg-[linear-gradient(180deg,#DCE8FB_-34.5%,#F7F9FD_99.95%)]"
          : "bg-primary-gradient text-white"
      } min-h-100 overflow-hidden text-left lg:min-h-115! 2xl:min-h-[55vh]!`}
    >
      {/* Left Content */}
      <div className="p-4 md:p-6 xl:pl-13 2xl:p-10!">
        <span
          className={`mb-4 hidden rounded-full border-[1.4px] px-4 pt-1.5 pb-1 text-[14px] font-medium lg:inline-block ${
            index % 2 === 0 ? "border-white text-white" : "border-[#1a2540] text-[#1a2540]"
          }`}
        >
          {data.tag}
        </span>

        <Text
          as="h3"
          variant="heading3"
          className={`mb-2 max-w-105 lg:mb-4 lg:text-[30px]! ${
            index % 2 === 0 ? "text-white" : "text-black"
          } leading-[1.18] font-semibold!`}
        >
          {data.title}
        </Text>

        <span
          className={`inline-block pb-1 font-semibold lg:hidden ${
            index % 2 === 0 ? "border-white text-white" : "border-[#1a2540] text-[#6B7280]"
          }`}
        >
          {data.tag}
        </span>

        <p className="leading- mb-6 max-w-120 text-lg! font-medium">{data.desc}</p>

        <Link
          href="#"
          className={`mt-auto hidden w-full rounded-[10px] px-7 py-2.5 text-center text-sm font-medium no-underline lg:inline-block ${
            index % 2 === 0
              ? "text-primary bg-white hover:bg-[#f0f0f0]"
              : "bg-primary-gradient hover:bg-primary-gradient-hover text-white"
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

        <Image
          src={data.mockup}
          alt="NN_ALERT"
          width={250}
          height={150}
          className="relative z-20 my-10"
        />
      </div>
    </div>
  );
}
