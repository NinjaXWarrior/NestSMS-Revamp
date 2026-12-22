import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";
import { CHRISTMAS_AURORA, CHRISTMAS_ENABLED as xmas } from "../christmas/config";
import HeroSantaFlight from "../christmas/HeroSantaFlight";
import WavingSanta from "../christmas/WavingSanta";
import { Flex, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";
import GradientText from "../ui/gradient-text";
import HeroInteractiveStage from "./HeroInteractiveStage";

// Phones: the hero buttons sit side by side, so they shrink to fit half the row each.
const BTN_MOBILE = "w-full px-3 text-sm sm:w-auto sm:px-6 sm:text-base";
// Same glass as the navbar: FROSTED_SURFACE normally, and the clearer bar ChristmasNavLogo
// switches to over the Christmas hero photo.
const GLASS_BTN = xmas
  ? "border-transparent bg-white/30 text-slate-800 ring-1 ring-slate-300/70 backdrop-blur-lg backdrop-saturate-150 hover:bg-white/45"
  : "border-transparent bg-white/55 text-slate-800 ring-1 ring-white/70 backdrop-blur-lg backdrop-saturate-150 shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] hover:bg-white/70";

// 1x1 transparent GIF: what phones get instead of the hero photo.
const BLANK_GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

export default function HeroSection() {
  const { props: heroBg } = getImageProps({
    src: "/images/christmas/hero-bg.webp",
    alt: "",
    fill: true,
    quality: 50,
    sizes: "100vw",
    priority: true,
  });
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
        // Tablet and up only: on phones the narrow crop put the trees right behind the dashboard.
        <div
          aria-hidden="true"
          data-xmas-photo=""
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-[900px] sm:block"
        >
          {/* It's the desktop LCP, so it loads early at high priority; the <source> keeps phones,
              where this wrapper is hidden, from downloading it at all. */}
          <picture>
            <source media="(min-width: 640px)" srcSet={heroBg.srcSet} sizes={heroBg.sizes} />
            <img
              {...heroBg}
              srcSet={undefined}
              src={BLANK_GIF}
              alt=""
              className="object-cover object-bottom opacity-10"
            />
          </picture>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_75%,#fff_100%)]" />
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
            className={cn(BTN_MOBILE, GLASS_BTN, xmas && "sm:min-w-52")}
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
            99.9% OTP Delivery
          </span>

          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <CheckCircle2 className="size-3.5 text-indigo-600" aria-hidden="true" />
            eSewa &amp; Khalti Instant Top-Up
          </span>
        </div> */}
      </FlexColumn>

      <div className="relative">
        <HeroInteractiveStage />
        {xmas && (
          // Same box as the stage's dashboard, so Santa stands near its bottom-right corner. Inset
          // below 1880px so the message bubble on his right stays on screen; half outside above that.
          // xl+ only: below that there is no room beside the dashboard and he would cover it.
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto hidden w-full max-w-[1380px] px-8 xl:block xl:max-[1699px]:max-w-[1200px]">
            <WavingSanta className="pointer-events-auto absolute right-10 -bottom-4 w-52 min-[1880px]:right-8 min-[1880px]:translate-x-[38%] 2xl:w-60" />
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent"
      />
    </section>
  );
}
