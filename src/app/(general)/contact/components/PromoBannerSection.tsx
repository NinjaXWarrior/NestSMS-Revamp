import Image from "next/image";
import { Container, Text } from "@/components/common/layout";
import "./Contact.css";

// --- Constants ---
const PROMO_CONTENT = {
  headlineBlue: "Really,",
  headlineDark: "real-time\nmessaging.",
  subheadline: "The best way to chat in real-time with friends.",
  qrLabel: "SCAN TO GET\nSTARTED WITH\nNEST SMS",
  images: {
    qrCode: "/temporary/scan-qr.png",
    arrow: "/images/shared/drawn-arrow.svg",
    mockup: "/images/contact/mockup.avif",
  },
};

export default function PromoBannerSection() {
  return (
    <Container as="section" className="">
      <Container
        as="section"
        className="my-12 bg-[linear-gradient(180deg,#AACEFF_-34.01%,#FFF8EB_150.15%)] py-18 sm:rounded-3xl"
      >
        <div className="relative mx-auto grid max-w-4xl items-center gap-16 sm:gap-10 lg:grid-cols-2 lg:gap-8">
          {/* Floating Decorative Elements */}
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            {/* Yellow bubble */}
            <div className="animate-float absolute top-[-5%] left-[-7%] flex">
              <Image
                src="/images/contact/hello.svg"
                alt="Decorative Yellow Bubble"
                width={50}
                height={50}
                className="h-12 w-12 sm:h-16 sm:w-16"
              />
            </div>

            {/* Arrow */}
            <div
              className="animate-float-soft absolute top-[10%] left-[-10%] flex"
              style={{ animationDelay: "1s" }}
            >
              <Image
                src="/images/contact/arrow.svg"
                alt="Decorative Arrow"
                width={50}
                height={50}
                className="size-11"
              />
            </div>

            {/* Small blue dots */}
            <div
              className="animate-float-dot bg-primary absolute top-[37%] left-[-8%] size-4 rounded-full"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="animate-float-dot bg-primary absolute top-[75%] left-[50%] size-4 rounded-full"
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
                className="leading-[1.1] lg:text-[52px]!"
              >
                <span className="text-primary block">{PROMO_CONTENT.headlineBlue}</span>
                <span className="whitespace-pre-line text-slate-900">
                  {PROMO_CONTENT.headlineDark}
                </span>
              </Text>

              <Text variant="paragraphMedium" className="text-slate-700">
                {PROMO_CONTENT.subheadline}
              </Text>
            </div>

            {/* QR Code Action Area */}
            <div className="relative h-full w-full">
              <Image
                src={PROMO_CONTENT.images.qrCode}
                alt="QR Code to start Nest SMS"
                width={600}
                height={300}
                className="w-80"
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
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </Container>
  );
}
