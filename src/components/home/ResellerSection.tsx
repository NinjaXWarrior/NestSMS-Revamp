import * as React from "react";
import Image from "next/image";
import Icon from "@/components/common/icon";
import resellerFeaturesData from "@/constants/reseller-features.json";
import { Text } from "../common/layout";

// --- Types ---
interface ResellerFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// --- Main Component ---
export default function ResellerSection() {
  const features = resellerFeaturesData as ResellerFeature[];

  return (
    <div className="py-12">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        {/* Left Side: Text and Features List */}
        <div className="flex flex-col">
          <Text
            as="h2"
            variant="heading2"
            weight="bold"
            className="mb-10 pr-4 text-slate-900 lg:mb-12"
          >
            Launch Your Own Bulk SMS Business
          </Text>

          <div className="flex flex-col">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`flex items-start gap-6 py-8 ${
                  index !== 0 ? "border-t border-gray-100" : "pt-0"
                } ${index === features.length - 1 ? "pb-0" : ""}`}
              >
                {/* Icon Wrapper */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100/80">
                  <Icon
                    name={feature.icon}
                    className="h-6 w-6 text-slate-700"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2.5">
                  <Text
                    as="h3"
                    variant="heading4"
                    weight="semibold"
                    className="text-slate-900"
                  >
                    {feature.title}
                  </Text>
                  <Text
                    variant="paragraphMedium"
                    className="leading-relaxed text-gray-700"
                  >
                    {feature.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[2rem]">
          <Image
            src="/images/home/dashboard.avif" // Update to your actual image path
            alt="Reseller Dashboard Interface Mockup"
            width={900}
            height={700}
            className="h-auto w-full rounded-xl shadow-2xl ring-1 ring-black/5"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={false}
          />
        </div>
      </div>
    </div>
  );
}
