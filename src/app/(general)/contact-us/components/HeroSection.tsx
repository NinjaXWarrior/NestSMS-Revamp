import Image from "next/image";
import { Container, Text } from "@/components/common/layout";
import ContactForm from "./ContactForm";

export default function HeroSection() {
  return (
    <section className="relative z-50 overflow-hidden py-6 pt-24! sm:py-12 md:py-6 lg:pt-35!">
      <div
        className="pointer-events-none absolute top-0 left-0 h-full w-full bg-[url('/images/shared/backgrounds/cloud-bg.avif')] bg-cover bg-center opacity-30"
        aria-hidden="true"
      />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-12">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Text as="h1" variant="heading1" weight="bold" className="text-slate-900">
                Connect with Nest SMS
              </Text>
              <Text
                variant="paragraphMedium"
                className="max-w-xl text-xl leading-relaxed text-slate-800"
              >
                Reach out to our team for expert support, account assistance, and customized bulk
                SMS solutions for your business.
              </Text>
            </div>
            <div className="relative hidden aspect-square w-full max-w-137.5 overflow-hidden rounded-2xl shadow-lg lg:block">
              <Image
                src="/images/contact-us/contact-hero.avif"
                alt="Nest SMS Team"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          {/* Right Column */}
          <div className="flex w-full flex-col pt-4 lg:pt-0">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
