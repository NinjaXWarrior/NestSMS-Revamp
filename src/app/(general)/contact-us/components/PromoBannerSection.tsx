import Image from "next/image";
import { Container, Text } from "@/components/common/layout";

// --- Constants ---
const PROMO_CONTENT = {
  headlineBlue: "Really,",
  headlineDark: "real-time\nmessaging.",
  subheadline: "The best way to chat in real-time with friends.",
  qrLabel: "SCAN TO GET\nSTARTED WITH\nNEST SMS",
  images: {
    qrCode: "/images/contact-us/QR.avif",
    arrow: "/images/shared/drawn-arrow.svg",
    mockup: "/images/contact-us/promotion_phone.avif",
  },
};

export default function PromoBannerSection() {
  return (
    <Container
      as="section"
      className="[contain-intrinsic-size:auto_900px] [content-visibility:auto]"
    >
      <Container className="my-6 mb-12 rounded-[16px] bg-[linear-gradient(180deg,#ADE2FA_-34.01%,#F0F9FF_150.15%)] py-10 sm:rounded-3xl md:my-12 lg:py-18">
        <div className="relative mx-auto grid items-center gap-16 sm:gap-10 lg:max-w-4xl lg:grid-cols-2 lg:gap-8">
          {/* Floating Decorative Elements */}
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            {/* Yellow bubble */}
            <div className="animate-float absolute flex lg:top-[-5%] lg:left-[-7%]">
              <Image
                src="/images/contact-us/hello.svg"
                alt=""
                width={50}
                height={50}
                className="h-12 w-12 sm:h-16 sm:w-16"
              />
            </div>

            {/* Arrow */}
            <div
              className="animate-float-soft absolute top-[10%] flex lg:left-[-10%]"
              style={{ animationDelay: "1s" }}
            >
              <Image
                src="/images/contact-us/arrow.svg"
                alt=""
                width={50}
                height={50}
                className="size-11"
              />
            </div>

            {/* Small blue dots */}
            <div
              className="animate-float-dot bg-primary absolute top-[37%] size-4 rounded-full lg:left-[-8%]"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="animate-float-dot bg-primary absolute top-[75%] size-4 rounded-full lg:left-[50%]"
              style={{ animationDelay: "1.3s" }}
            />
            <div
              className="animate-float-dot bg-primary absolute top-[10%] left-[57%] size-3 rounded-full"
              style={{ animationDelay: "0s" }}
            />
            <div
              className="animate-float-dot bg-primary absolute top-[48%] right-[6%] size-4 rounded-full"
              style={{ animationDelay: "0.8s" }}
            />
          </div>

          {/* Left Column: Content & QR */}
          <div className="relative z-10 flex w-full flex-col gap-6">
            <div className="flex flex-col gap-4">
              <Text
                as="h2"
                variant="displaySmall"
                weight="bold"
                className="text-center leading-[1.1] lg:text-left lg:text-[52px]!"
              >
                <span className="text-primary hidden lg:block">{PROMO_CONTENT.headlineBlue}</span>
                <span className="hidden whitespace-pre-line text-slate-900 lg:block">
                  {PROMO_CONTENT.headlineDark}
                </span>

                <span className="text-center! lg:hidden">
                  <span className="text-primary">{PROMO_CONTENT.headlineBlue}</span>
                  {""}
                  {PROMO_CONTENT.headlineDark}
                </span>
              </Text>

              <Text variant="paragraphMedium" className="text-center text-[#1F2937] lg:text-left">
                {PROMO_CONTENT.subheadline}
              </Text>
            </div>

            {/* QR Code Action Area */}
            <div className="relative mt-6 h-full w-full">
              <Image
                src={PROMO_CONTENT.images.qrCode}
                alt="QR Code to start Nest SMS"
                width={600}
                height={300}
                className="w-80"
                sizes="320px"
                quality={60}
              />
            </div>
          </div>

          {/* Right Column: Mobile App Mockup */}
          <div className="relative z-10 flex w-full items-end justify-center">
            <div className="relative">
              <Image
                src={PROMO_CONTENT.images.mockup}
                alt="Nest SMS Mobile Dashboard Mockup"
                width={220}
                height={800}
                className="object-contain object-bottom drop-shadow-2xl"
                sizes="220px"
                quality={60}
              />
            </div>
          </div>
        </div>
      </Container>
    </Container>
  );
}
