"use client";

import { useEffect } from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import XmasDecor from "@/components/christmas/XmasDecor";
import Icon from "@/components/common/icon";
import { PRICING_PLANS } from "@/constants/home";
import { cn } from "@/lib/utils";
import { Container, FlexColumn, Text } from "../common/layout";

const WHATSAPP_NUMBER = "9779715111199";

function getWhatsAppUrl(planName: string) {
  const message = `Hello, I am interested in the ${planName} plan for bulk SMS. Please provide more details.`;

  return `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    message,
  )}`;
}

function PricingDetail({
  label,
  value,
  highlighted,
}: {
  label: string;
  value: string;
  highlighted: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Text
        className={cn("text-base! font-medium", highlighted ? "text-white/80" : "text-[#1B1B1B]")}
      >
        {label}
      </Text>

      <Text
        weight="medium"
        className={cn("text-right text-base!", highlighted ? "text-white" : "text-[#1B1B1B]")}
      >
        {value}
      </Text>
    </div>
  );
}

function FeatureList({
  features,
  highlighted,
}: {
  features: { name: string; included: boolean }[];
  highlighted: boolean;
}) {
  return (
    <ul className="flex flex-col">
      {features.map((feature) => (
        <li key={feature.name} className="flex items-center gap-3 py-1.5">
          <span
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded-sm",
              feature.included
                ? highlighted
                  ? "bg-white"
                  : "bg-black"
                : highlighted
                  ? "bg-white/10"
                  : "bg-black/20",
            )}
          >
            <Icon
              name={feature.included ? "lucide:check" : "lucide:x"}
              className={cn(
                "size-3",
                feature.included
                  ? highlighted
                    ? "text-primary"
                    : "text-white"
                  : highlighted
                    ? "text-white/50"
                    : "text-gray-600",
              )}
            />
          </span>

          <Text
            className={cn(
              "text-sm",
              feature.included
                ? highlighted
                  ? "text-white"
                  : "text-slate-800"
                : highlighted
                  ? "text-white/50"
                  : "text-gray-800",
            )}
          >
            {feature.name}
          </Text>
        </li>
      ))}
    </ul>
  );
}

function PricingCard({ plan }: { plan: (typeof PRICING_PLANS)[number] }) {
  const highlighted = plan.isHighlighted;

  return (
    <FlexColumn
      className={cn(
        "relative h-full justify-between rounded-[2rem] p-6 lg:p-8",
        highlighted
          ? "bg-primary-gradient text-white"
          : "bg-linear-to-b from-[#DCE8FB] to-[#F7F9FD] text-slate-900",
      )}
    >
      <div>
        {/* Plan Header */}
        <div className="mb-6 text-center">
          <Text
            as="h3"
            variant="heading3"
            weight="bold"
            className={cn("mb-3", highlighted ? "text-white" : "text-slate-900")}
          >
            {plan.name}
          </Text>

          <Text
            className={cn(
              "leading-relaxed lg:text-base!",
              highlighted ? "text-white/80" : "text-[#1F2937]",
            )}
          >
            {plan.description}
          </Text>
        </div>

        {/* CTA */}
        <div className="mb-6">
          <Link
            href={getWhatsAppUrl(plan.name)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex w-full items-center justify-center rounded-lg py-3 transition-transform hover:scale-[1.02]",
              highlighted ? "bg-white" : "bg-black",
            )}
          >
            <Text
              variant="paragraphSmall"
              weight="medium"
              className={highlighted ? "text-slate-900" : "text-white"}
            >
              Talk to Sales
            </Text>
          </Link>
        </div>

        {/* Volume & Rate */}
        <div
          className={cn("mb-3 border-b pb-3", highlighted ? "border-white/20" : "border-black/10")}
        >
          <Text
            weight="semibold"
            className={cn("mb-2 text-base!", highlighted ? "text-white" : "text-slate-900")}
          >
            VOLUMES
          </Text>

          <div className="space-y-2">
            <PricingDetail
              label="Messages"
              value={plan.volume.messages}
              highlighted={highlighted}
            />
          </div>
        </div>

        {/* Admin Limits */}
        {/* <div
          className={cn("mb-3 border-b pb-3", highlighted ? "border-white/20": "border-black/10")}
        >
          <Text
            weight="semibold"
            className={cn("mb-2 text-base!", highlighted ? "text-white": "text-slate-900")}
          >
            ADMIN LIMITS
          </Text>

          <div className="space-y-2">
            <PricingDetail
              label="Daily SMS limit"
              value={plan.adminLimits.dailySmsLimit}
              highlighted={highlighted}
            />

            <PricingDetail
              label="Monthly SMS limit"
              value={plan.adminLimits.monthlySmsLimit}
              highlighted={highlighted}
            />
          </div>
        </div> */}

        {/* Services */}
        <Text
          weight="semibold"
          className={cn("mb-3 text-base!", highlighted ? "text-white" : "text-slate-900")}
        >
          SERVICES
        </Text>

        <FeatureList features={plan.features} highlighted={highlighted} />
      </div>
    </FlexColumn>
  );
}

export default function PricingSection() {
  const [emblaRef] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
      dragFree: true,
      breakpoints: {
        "(min-width: 1024px)": { active: false },
      },
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );

  // Coming from another page, the router's scroll to /#pricing gets overridden; redo it once settled.
  useEffect(() => {
    if (window.location.hash !== "#pricing") return;
    const id = setTimeout(() => document.getElementById("pricing")?.scrollIntoView(), 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <Container id="pricing" className="mt-4 scroll-mt-28 py-6 sm:py-12 2xl:pt-6!">
      {/* Section Header */}
      <FlexColumn className="mb-12 items-center text-center">
        <Text as="h2" variant="heading2" weight="bold" className="mb-4 text-slate-900">
          Flexible Bulk SMS Price in Nepal
        </Text>

        <Text variant="paragraphMedium" className="text-[16px]! font-medium text-[#374151]">
          Choose customized pricing tiers with affordable SMS plans for every business.
        </Text>
      </FlexColumn>

      {/* Pricing Cards */}
      <div ref={emblaRef} className="overflow-hidden lg:overflow-visible">
        <div className="flex touch-pan-y gap-4 lg:grid lg:grid-cols-2 lg:gap-6 xl:grid-cols-3 xl:gap-8">
          {PRICING_PLANS.map((plan) => (
            <div key={plan.id} className="min-w-0 flex-[0_0_88%] sm:basis-[48%] lg:flex-auto">
              <PricingCard plan={plan} />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
