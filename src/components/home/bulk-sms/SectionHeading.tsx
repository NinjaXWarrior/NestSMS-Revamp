import { Text } from "@/components/common/layout";

export function SectionHeading() {
  return (
    <div className="px-6 pb-10 text-center">
      <Text
        as="h2"
        variant="heading2"
        className="mb-2 text-[clamp(30px,4.4vw,50px)] leading-tight font-bold tracking-tight text-[#1a2540]"
      >
        Types of Bulk SMS You Can Send in Nepal
      </Text>

      <p className="m-0 text-[18px] text-[#5b6478]">
        Send every type of message your business needs across all of Nepal.
      </p>
    </div>
  );
}
