import { Text } from "@/components/common/layout";

export function JourneySectionHeading() {
  return (
    <div className="mx-auto mb-6 max-w-3xl px-6 text-center lg:mb-10">
      <Text
        as="h2"
        variant="heading2"
        className="mb-4 text-3xl leading-tight font-bold text-slate-900 md:text-4xl lg:text-5xl"
      >
        Our Journey
      </Text>
    </div>
  );
}
