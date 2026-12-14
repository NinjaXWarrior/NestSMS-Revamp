import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { Flex, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";
import GradientText from "../ui/gradient-text";
import HeroInteractiveStage from "./HeroInteractiveStage";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-linear-to-b from-[#eaf4ff] via-[#f6faff] to-white pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-38"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(14,165,233,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-72 w-[min(90vw,54rem)] -translate-x-1/2 rounded-full bg-sky-300/20 blur-3xl"
      />

      <FlexColumn className="relative z-10 mx-auto max-w-4xl items-center justify-center gap-5 px-4 text-center">
        <Link
          href="/features"
          className="inline-flex items-center gap-2 rounded-full border border-sky-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs backdrop-blur-sm transition-colors hover:border-sky-300 hover:bg-white sm:text-[13px]"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-500 motion-safe:animate-pulse"
          />
          <span>Nepal&apos;s #1 Bulk SMS &amp; OTP Infrastructure</span>
          <ArrowRight className="size-3.5 text-sky-600" aria-hidden="true" />
        </Link>

        <Text
          id="hero-heading"
          as="h1"
          variant="heading1"
          weight="bold"
          className="max-w-3xl text-center text-[34px] leading-[1.1] tracking-[-0.03em] text-slate-950 sm:text-[44px] lg:text-[54px]!"
        >
          Best{" "}
          <GradientText
            colors={[
              "rgba(14, 165, 233, 0.95)",
              "rgba(59, 130, 246, 0.95)",
              "rgba(99, 102, 241, 0.92)",
              "rgba(16, 185, 129, 0.9)",
              "rgba(14, 165, 233, 0.95)",
            ]}
            animationSpeed={7}
            angle={105}
          >
            Bulk SMS
          </GradientText>{" "}
          Service in Nepal, Built for Real-Time Scale
        </Text>

        <Text
          variant="subHeading"
          className="max-w-2xl text-center font-normal text-slate-600 sm:text-[18px] sm:leading-7"
        >
          Deliver OTPs, transactional alerts, and marketing campaigns across NTC and Ncell with live
          route telemetry, instant eSewa &amp; Khalti top-ups, and one unified dashboard.
        </Text>

        <Flex className="mt-1 flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Button
            href="https://myaccount.nestsms.com/login/"
            size="lg"
            icon="lucide:arrow-right"
            iconPosition="end"
          >
            Get Started Free
          </Button>
          <Button
            href="#features"
            variant="outline"
            size="lg"
            className="border-slate-300 bg-white/85 text-slate-800 hover:bg-white"
          >
            Explore Features
          </Button>
        </Flex>

        <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600 sm:text-sm">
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
            <Zap className="size-3.5 text-sky-600" aria-hidden="true" />
            Direct NTC &amp; Ncell Routes
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
            99.9% OTP Delivery
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <CheckCircle2 className="size-3.5 text-indigo-600" aria-hidden="true" />
            eSewa &amp; Khalti Instant Top-Up
          </span>
        </div>
      </FlexColumn>

      <HeroInteractiveStage />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent"
      />
    </section>
  );
}
