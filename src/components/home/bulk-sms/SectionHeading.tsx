import { Text } from "@/components/common/layout";

export function SectionHeading() {
  return (
    <div className="pb-6 text-left min-[1900px]:pb-10 lg:px-6 lg:text-center">
      <Text
        as="h2"
        variant="heading2"
        className="mb-2 leading-tight font-bold tracking-tight text-[#1a2540]"
      >
        Types of Bulk SMS You Can Send in Nepal
      </Text>

      <p className="m-0 text-[18px] font-medium text-[#374151]">
        Send every type of message your business needs with reliable bulk SMS service in Nepal.
      </p>
    </div>
  );
}
