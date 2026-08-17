import Link from "next/link";
import Icon from "@/components/common/icon";
import pricingPlansData from "@/constants/pricing-plans.json";
import { cn } from "@/lib/utils";
import { Text } from "../common/layout";

// --- Types ---
interface PricingPlan {
  id: string;
  name: string;
  description: string;
  features: string[];
  isHighlighted: boolean;
}

// --- Main Component ---
export default function PricingSection() {
  const plans = pricingPlansData as PricingPlan[];

  return (
    <div className="py-12">
      {/* Header */}
      <div className="mb-12 flex flex-col items-center text-center">
        <Text
          as="h2"
          variant="heading2"
          weight="bold"
          className="mb-4 text-slate-900"
        >
          Flexible Bulk SMS Pricing in Nepal
        </Text>
        <Text variant="paragraphMedium" className="text-gray-600">
          Choose customized pricing tiers with affordable SMS plans for every
          business.
        </Text>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
        {plans.map(plan => {
          const isHighlighted = plan.isHighlighted;

          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-[2rem] p-8 lg:p-10",
                isHighlighted
                  ? "bg-blue-600 text-white"
                  : "bg-gradient-to-b from-[#d5e3fc] to-[#fcf6e8] text-slate-900" // Approximates the light blue to warm cream gradient
              )}
            >
              <div>
                {/* Plan Header */}
                <div className="mb-8 text-center">
                  <Text
                    as="h3"
                    variant="heading3"
                    weight="bold"
                    className={cn(
                      "mb-3",
                      isHighlighted ? "text-white" : "text-slate-900"
                    )}
                  >
                    {plan.name}
                  </Text>
                  <Text
                    variant="paragraphMedium"
                    className={cn(
                      "leading-relaxed",
                      isHighlighted ? "text-blue-100" : "text-gray-600"
                    )}
                  >
                    {plan.description}
                  </Text>
                </div>

                {/* Features List */}
                <ul className="flex flex-col">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className={cn(
                        "flex items-center justify-between py-2.5",
                        index !== plan.features.length - 1 &&
                          (isHighlighted
                            ? "border-b border-blue-500"
                            : "border-b border-gray-200/60")
                      )}
                    >
                      <Text
                        variant="paragraphLarge"
                        weight="medium"
                        className={
                          isHighlighted ? "text-white" : "text-slate-800"
                        }
                      >
                        {feature}
                      </Text>

                      {/* Custom Checkbox Icon to match design */}
                      <div
                        className={cn(
                          "flex size-6 items-center justify-center rounded-[4px]",
                          isHighlighted ? "bg-white" : "bg-black"
                        )}
                      >
                        <Icon
                          name="lucide:check"
                          className={cn(
                            "h-3 w-3",
                            isHighlighted ? "text-blue-600" : "text-white"
                          )}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-10 pt-2">
                <Link
                  href={`/get-started?plan=${plan.id}`}
                  className={cn(
                    "flex w-full items-center justify-center rounded-full py-3.5 capitalize transition-transform hover:scale-[1.02] focus:ring-2 focus:ring-offset-2 focus:outline-none",
                    isHighlighted
                      ? "bg-white focus:ring-white"
                      : "bg-black focus:ring-black"
                  )}
                >
                  <Text
                    variant="paragraphSmall"
                    weight="medium"
                    className={isHighlighted ? "text-slate-900" : "text-white"}
                  >
                    get started
                  </Text>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
