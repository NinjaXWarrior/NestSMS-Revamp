import Image from "next/image";
import Icon from "@/components/common/icon";
import { RESELLER_FEATURES } from "@/constants/home";
import { Container, FlexColumn, Text } from "../common/layout";

// --- Main Component ---
export default function ResellerSection() {
  const features = RESELLER_FEATURES;

  return (
    <Container className="py-6 sm:py-12">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        {/* Left Side: Text and Features List */}
        <FlexColumn>
          <FlexColumn className="mb-10 gap-4 pr-4 text-slate-900 lg:mb-12">
            <Text as="h2" variant="heading2" weight="bold">
              Launch Your Own Bulk SMS Business
            </Text>

            <Text className="" weight={"medium"}>
              Start your own bulk SMS service in Nepal by reselling high-speed NTC and Ncell
              messaging services to your clients with full control over pricing.
            </Text>
          </FlexColumn>

          <FlexColumn>
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`flex items-start gap-6 py-6 ${
                  index !== 0 ? "border-t border-[#C7D7DA]" : "pt-0"
                } ${index === features.length - 1 ? "pb-0" : ""}`}
              >
                {/* Icon Wrapper */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E4ECEE]">
                  <Icon name={feature.icon} className="h-6 w-6 text-slate-700" />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2.5">
                  <Text
                    as="h3"
                    variant="paragraphXLarge"
                    weight="semibold"
                    className="font-medium text-[#101010] lg:text-xl!"
                  >
                    {feature.title}
                  </Text>
                  <Text
                    variant="paragraphMedium"
                    className="text-base! leading-relaxed font-medium text-[#101010]"
                  >
                    {feature.description}
                  </Text>
                </div>
              </div>
            ))}
          </FlexColumn>
        </FlexColumn>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-sm lg:rounded-[2rem]">
          <Image
            src="/images/home/reseller-dashboard.avif" // Update to your actual image path
            alt="Reseller Dashboard Interface Mockup"
            width={900}
            height={700}
            className="h-auto w-full rounded-xl shadow-2xl ring-1 ring-black/5"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={false}
          />
        </div>
      </div>
    </Container>
  );
}
