import Image from "next/image";
import Link from "next/link";
import XmasDecor from "@/components/christmas/XmasDecor";
import Icon from "@/components/common/icon"; // Assuming standard Iconify wrapper

import { WHY_CHOOSE_US_DATA } from "@/constants/home";
import { Container, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";

// --- Main Component ---
export default function WhyChooseUsSection() {
  const { title, description, features, cta } = WHY_CHOOSE_US_DATA;

  return (
    <Container className="2xl::mt-0! relative z-50 overflow-hidden bg-white py-6 pb-6 min-[1800px]:mt-0 lg:mt-10! lg:py-16 xl:mt-0!">
      <XmasDecor
        art="pine-corner"
        sizes="200px"
        className="absolute top-0 right-0 z-10 w-20 lg:w-28 xl:w-32"
      />
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 2xl:gap-16">
        {/* Left Side: Image with Floating Notification */}
        <div className="relative h-[110%] min-h-80 w-full overflow-hidden rounded-[12px]">
          {/* Main Background Image */}
          <div className="relative h-full w-full">
            <Image
              src="/images/home/whychooseus.avif"
              alt="Person using Nest SMS on smartphone"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right Side: Content */}
        <FlexColumn className="gap-6 lg:gap-4">
          <FlexColumn className="gap-3">
            <Text as="h2" variant="heading2" weight="bold" className="pr-4 text-slate-900 lg:pr-12">
              {title}
            </Text>
            <Text
              variant="paragraphMedium"
              className="text-base font-medium text-gray-600 lg:leading-relaxed! xl:text-xl!"
            >
              {description}
            </Text>
          </FlexColumn>

          {/* Features List */}
          <ul className="flex flex-col gap-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  <Icon name="lucide:check" className="text-primary h-5 w-5" />
                </div>
                <Text variant="paragraphMedium" className="text-gray-700">
                  {feature}
                </Text>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="pt-3">
            <Link href={cta.href}>
              <Button className="bg-primary-gradient hover:bg-primary-gradient-hover h-11 rounded-md px-6 font-medium text-white transition-colors">
                {cta.label}
              </Button>
            </Link>
          </div>
        </FlexColumn>
      </div>
    </Container>
  );
}
