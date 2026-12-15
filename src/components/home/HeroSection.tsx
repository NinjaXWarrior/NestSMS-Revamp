import Image from "next/image";
import { cn } from "@/lib/utils";
import { CHRISTMAS_AURORA, CHRISTMAS_ENABLED as xmas } from "../christmas/config";
import HeroSantaFlight from "../christmas/HeroSantaFlight";
import Snowfall from "../christmas/Snowfall";
import { Flex, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";
import GradientText from "../ui/gradient-text";
import HeroInteractiveStage from "./HeroInteractiveStage";

// Phones: the hero buttons sit side by side, so they shrink to fit half the row each.
const BTN_MOBILE = "w-full px-3 text-sm sm:w-auto sm:px-6 sm:text-base";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-38",
        xmas ? "bg-white" : "bg-linear-to-b from-[#DCE8FB]/65 via-[#EEF3FB]/70 to-white",
      )}
    >
      {xmas ? (
        // Snowy mountains and Christmas pine trees with warm lights; the sky is the white page.
        <div
          aria-hidden="true"
          data-xmas-photo=""
          className="pointer-events-none absolute inset-x-0 top-0 h-[820px] [--xmas-fall:900px] sm:h-[900px]"
        >
          <Image
            src="/images/christmas/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom opacity-10"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_75%,#fff_100%)]" />
          <Snowfall />
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(35,117,224,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(35,117,224,0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)] bg-[size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="bg-primary/15 pointer-events-none absolute top-16 left-1/2 h-72 w-[min(90vw,54rem)] -translate-x-1/2 rounded-full blur-3xl"
          />
        </>
      )}

      {xmas && <HeroSantaFlight />}

      <FlexColumn className="relative z-10 mx-auto max-w-4xl items-center justify-center gap-5 px-4 text-center">
        <Text
          id="hero-heading"
          as="h1"
          variant="heading1"
          weight="bold"
          className={cn(
            "max-w-3xl text-center text-[34px] leading-[1.1] tracking-[-0.03em] sm:text-[44px] lg:text-[54px]!",
            "text-slate-950",
          )}
        >
          Best{" "}
          <GradientText
            colors={
              // Christmas: the aurora pastels; otherwise the brand blues.
              xmas
                ? CHRISTMAS_AURORA
                : [
                    "rgba(35, 117, 224, 0.98)",
                    "rgba(74, 148, 236, 0.95)",
                    "rgba(99, 102, 241, 0.92)",
                    "rgba(35, 117, 224, 0.98)",
                  ]
            }
            animationSpeed={7}
            angle={105}
          >
            Bulk SMS
          </GradientText>{" "}
          Service in Nepal, Built for Real-Time Scale
        </Text>

        <Text
          variant="subHeading"
          className={cn(
            "max-w-3xl text-center text-sm font-normal sm:text-[18px] sm:leading-7",
            "text-slate-600",
          )}
        >
          Deliver OTPs, alerts, and marketing campaigns across NTC and Ncell with live route
          tracking and instant eSewa & Khalti top-ups - all from one dashboard.
        </Text>

        <Flex className="mt-1 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <Button
            href="https://myaccount.nestsms.com/login/"
            size="lg"
            icon="lucide:arrow-right"
            iconPosition="end"
            // bg-clip-border fills the 1px border so it matches Explore Features' size.
            className={cn(BTN_MOBILE, xmas && "bg-clip-border sm:min-w-52")}
          >
            Get Started Free
          </Button>
          <Button
            href="#features"
            variant="outline"
            size="lg"
            className={
              xmas
                ? `${BTN_MOBILE} border-slate-300 bg-white/85 text-slate-800 ring-0 hover:bg-white sm:min-w-52`
                : `${BTN_MOBILE} border-slate-300 bg-white/85 text-slate-800 hover:bg-white`
            }
          >
            Explore Features
          </Button>
        </Flex>

        {/* <div
          className={cn(
            "mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm",
            xmas
              ? "text-orange-50/85 [text-shadow:0_1px_8px_rgb(30_8_4/.7)] [&_.font-medium]:text-orange-50/90 [&_.font-semibold]:text-white [&_a]:decoration-white/40 [&_a:hover]:text-white"
              : "text-slate-600",
          )}
        >
          <div className="flex items-center gap-1.5">
            <span>Excellent</span>
            <Image
              src="/images/shared/icons/ratings.png"
              alt="5 star rating"
              width={96}
              height={17}
              className="h-4 w-auto"
            />
            <span className="font-semibold text-slate-900">300+</span>
            <Link
              href="https://share.google/US5tJJKR1yitb6DF8"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-400 underline-offset-2 hover:text-slate-900"
            >
              Reviews on
            </Link>
            <Image
              src="/images/icons/google.svg"
              alt="Google"
              width={18}
              height={18}
              className="size-4"
            />
          </div>

          <span aria-hidden="true" className="hidden h-3.5 w-px bg-slate-300 sm:inline-block" />

          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <Zap className="text-primary size-3.5" aria-hidden="true" />
            Direct NTC &amp; Ncell Routes
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
            98% OTP Delivery
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <CheckCircle2 className="size-3.5 text-indigo-600" aria-hidden="true" />
            eSewa &amp; Khalti Instant Top-Up
          </span>
        </div> */}
      </FlexColumn>

      <HeroInteractiveStage />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent"
      />
    </section>
  );
}
