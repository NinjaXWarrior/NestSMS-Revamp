import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { ADVANCE_FEATURES } from "@/constants/home";
import { cn } from "@/lib/utils";
import { AdvancedFeature } from "@/types/home";
import { FlexColumn, FlexRow, Text } from "../common/layout";

export default function AdvancedFeaturesSection() {
  const features = ADVANCE_FEATURES as AdvancedFeature[];

  return (
    <div className="py-12">
      {/* Header Area */}
      <FlexColumn className="mb-10 items-start justify-between gap-4 md:flex-row md:items-end lg:mb-12">
        <Text
          as="h2"
          variant="heading2"
          weight="bold"
          className="text-slate-900"
        >
          Advanced Features of Nest SMS
        </Text>
        <Link
          href="/features"
          className="group flex items-center gap-2 rounded transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
        >
          <Text
            variant="paragraphMedium"
            weight="semibold"
            className="text-blue-600 group-hover:text-blue-700"
          >
            View all features
          </Text>
          <Icon
            name="lucide:arrow-right"
            className="h-4 w-4 text-blue-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-700"
          />
        </Link>
      </FlexColumn>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {features.map(feature => {
          const isBlue = feature.theme === "blue";

          return (
            <FlexColumn
              key={feature.id}
              className={cn(
                "relative min-h-115 w-full overflow-hidden rounded-[2rem]",
                isBlue
                  ? "bg-blue-600"
                  : "bg-linear-to-b from-blue-50 via-gray-50/50 to-orange-50/50 ring-1 ring-gray-100"
              )}
            >
              {/* Layout: Text at the Top */}
              {feature.layout === "text-top" && (
                <>
                  <FlexColumn className="gap-3 p-8 pb-0 lg:p-10 lg:pb-0">
                    <Text
                      as="h3"
                      variant="heading3"
                      weight="bold"
                      className="text-white"
                    >
                      {feature.title}
                    </Text>
                    <Text
                      variant="paragraphMedium"
                      className="leading-relaxed text-blue-50"
                    >
                      {feature.description}
                    </Text>

                    {/* Optional Pills (Auto Reminder specific) */}
                    {feature.pills && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {feature.pills.map(pill => (
                          <div
                            key={pill}
                            className="rounded-full bg-white px-3.5 py-1.5 shadow-sm"
                          >
                            <Text
                              variant="labelXSmall"
                              weight="semibold"
                              className="text-gray-900"
                            >
                              {pill}
                            </Text>
                          </div>
                        ))}
                      </div>
                    )}
                  </FlexColumn>

                  {/* Bottom Image Wrapper */}
                  <FlexRow className="relative mt-auto w-full flex-1 items-end justify-center px-4 pt-8">
                    <FlexRow className="relative h-62.5 w-full items-end sm:h-75">
                      <Image
                        src={feature.image}
                        alt={`${feature.title} illustration`}
                        fill
                        className="object-contain object-bottom"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </FlexRow>
                  </FlexRow>
                </>
              )}

              {/* Layout: Image at the Top */}
              {feature.layout === "image-top" && (
                <>
                  {/* Top Image Wrapper */}
                  <div className="relative flex w-full flex-1 items-start justify-center px-6 pt-8 lg:px-8">
                    <div className="relative h-[250px] w-full sm:h-75">
                      <Image
                        src={feature.image}
                        alt={`${feature.title} illustration`}
                        fill
                        className="object-contain object-top"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                  </div>

                  <FlexColumn className="mt-auto gap-3 p-8 pt-0 lg:p-10 lg:pt-0">
                    <Text
                      as="h3"
                      variant="heading3"
                      weight="bold"
                      className="text-slate-900"
                    >
                      {feature.title}
                    </Text>
                    <Text
                      variant="paragraphMedium"
                      className="leading-relaxed text-gray-600"
                    >
                      {feature.description}
                    </Text>
                  </FlexColumn>
                </>
              )}
            </FlexColumn>
          );
        })}
      </div>
    </div>
  );
}
