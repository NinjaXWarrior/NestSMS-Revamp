import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon"; // Assuming standard Iconify wrapper
import { Button } from "@/components/ui/button"; // Standard shadcn button

import { WHY_CHOOSE_US_DATA } from "@/constants/home";
import { FlexColumn, Text } from "../common/layout";

// --- Main Component ---
export default function WhyChooseUsSection() {
  const { title, description, features, cta } = WHY_CHOOSE_US_DATA;

  return (
    <div className="overflow-hidden py-12">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* Left Side: Image with Floating Notification */}
        <div className="relative h-[110%] w-full overflow-hidden rounded-2xl">
          {/* Main Background Image */}
          <div className="relative h-full w-full">
            <Image
              src="/images/home/whychoose.avif"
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
            <Text
              as="h2"
              variant="heading2"
              weight="bold"
              className="pr-4 text-slate-900 lg:pr-12"
            >
              {title}
            </Text>
            <Text
              variant="paragraphMedium"
              className="leading-relaxed text-gray-600"
            >
              {description}
            </Text>
          </FlexColumn>

          {/* Features List */}
          <FlexColumn className="gap-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  <Icon name="lucide:check" className="h-5 w-5 text-blue-600" />
                </div>
                <Text variant="paragraphMedium" className="text-gray-700">
                  {feature}
                </Text>
              </li>
            ))}
          </FlexColumn>

          {/* CTA Button */}
          <div className="pt-3">
            <Link href={cta.href}>
              <Button className="h-11 rounded-md bg-blue-600 px-6 font-medium text-white transition-colors hover:bg-blue-700">
                {cta.label}
              </Button>
            </Link>
          </div>
        </FlexColumn>
      </div>
    </div>
  );
}
