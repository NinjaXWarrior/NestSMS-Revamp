import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon"; // Assuming standard Iconify wrapper
import { Button } from "@/components/ui/button"; // Standard shadcn button

import { Container, Text } from "../common/layout";

// --- Constants ---
const FEATURES_LIST = [
  "99.9% High-Priority Delivery Success Rate",
  "Smart AI writing & Multi-Language Support",
  "Advanced Content Filtering & Spam Protection",
  "Real-Time Analytics & Carrier Insights",
  "Instant Credits Top-Ups via Local Payment",
  "Custom Sender ID for Enhanced Brand Trust",
];

// --- Main Component ---
export default function WhyChooseUsSection() {
  return (
    <div className="overflow-hidden py-12">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* Left Side: Image with Floating Notification */}
        <div className="relative h-[110%] w-full overflow-hidden rounded-2xl">
          {/* Main Background Image */}
          <div className="relative h-full w-full">
            <Image
              src="/images/home/whychoose.avif" // Replace with your actual clean image path
              alt="Person using Nest SMS on smartphone"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col gap-6 lg:gap-4">
          <div className="flex flex-col gap-3">
            <Text
              as="h2"
              variant="heading2"
              weight="bold"
              className="pr-4 text-slate-900 lg:pr-12"
            >
              Why Choose Nest SMS as Your Bulk SMS Service
            </Text>
            <Text
              variant="paragraphMedium"
              className="leading-relaxed text-gray-600"
            >
              Connect with thousands of customers across Nepal using a bulk SMS
              platform built for speed and reliability. Whether you need to
              deliver high-volume promotional broadcasts or instant OTP, Nest
              SMS provides AI-powered tools, spam protection, a secure API, and
              transparent local pricing to help your business scale
              effortlessly.
            </Text>
          </div>

          {/* Features List */}
          <ul className="flex flex-col gap-3">
            {FEATURES_LIST.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  <Icon name="lucide:check" className="h-5 w-5 text-blue-600" />
                </div>
                <Text variant="paragraphMedium" className="text-gray-700">
                  {feature}
                </Text>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="pt-3">
            <Button className="h-11 rounded-md bg-blue-600 px-6 font-medium text-white transition-colors hover:bg-blue-700">
              <Link href="/get-started">Get started</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
