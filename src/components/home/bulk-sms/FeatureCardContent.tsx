import { Text } from "@/components/common/layout";
import type { CARDS } from "@/constants/home";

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
          : "bg-[#0842C5] text-white"
      } min-h-105 overflow-hidden p-4 text-left sm:p-6`}
    >
      {/* Left Content */}
      <div className="p-4 md:p-6 lg:p-8 xl:p-12 2xl:p-16">
        <div className="mb-5 hidden gap-1.5 lg:flex">
          {[...Array(index + 1)].map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 w-4 rounded-sm ${index % 2 === 0 ? "bg-white" : "bg-[#1a2540]"}`}
            />
          ))}
        </div>

        <span
          className={`mb-5 inline-block rounded-full border-[1.4px] px-4 py-1.5 text-[13px] font-semibold ${
            index % 2 === 0 ? "border-white text-white" : "border-[#1a2540] text-[#1a2540]"
          }`}
        >
          {data.tag}
        </span>

        <Text
          as="h3"
          variant="heading3"
          className={`mb-4 max-w-105 lg:text-[30px] ${
            index % 2 === 0 ? "text-white" : "text-black"
          } leading-[1.18] font-semibold!`}
        >
          {data.title}
        </Text>

        <p className="mb-7 max-w-120 text-lg leading-relaxed">{data.desc}</p>

        <a
          href="#"
          className={`hidden w-full rounded-[10px] px-7 py-3 text-center text-sm font-semibold no-underline lg:inline-block ${
            index % 2 === 0
              ? "bg-white text-[#0284C7] hover:bg-[#f0f0f0]"
              : "bg-[#0284C7] text-white hover:bg-[#0269b3]"
          }`}
        >
          {data.cta}
        </a>
      </div>

      {/* Phone Mockup */}
      <div className="relative flex h-full items-center justify-center">
        <div className="mt-1.5 flex h-[320px] w-[170px] flex-col items-center rounded-[24px] bg-[#0e1320] px-4 py-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] md:mt-0 md:h-[350px] md:w-[180px]">
          <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#4a5169] text-xl text-[#c9cede]">
            ☺
          </div>

          <div className="mb-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-bold tracking-wider text-[#e8eaf1]">
            {data.sender}
          </div>

          <div className="mb-auto pt-1 text-[10.5px] text-[#6b7180]">{data.time}</div>

          <div className="max-w-[88%] self-start rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-[4px] bg-[#e9ebf2] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#1a2540] shadow-[0_4px_10px_rgba(0,0,0,0.25)]">
            {data.msg}
          </div>
        </div>
      </div>
    </div>
  );
}
