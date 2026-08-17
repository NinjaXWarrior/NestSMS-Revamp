import Image from "next/image";
import Link from "next/link";
import { FlexColumn, Text } from "@/components/common/layout";
import {
  AI_ICONS,
  CONTACT_INFO,
  FOOTER_NAVIGATION,
  LEGAL_LINKS,
  PAYMENT_GATEWAYS,
} from "@/constants/footer-links";
import NavigationColumn from "./NavigationColumn";

export default async function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Site footer"
      className="relative container mx-auto overflow-hidden bg-white pt-16 pb-8 md:rounded-t-3xl"
    >
      <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Branding, Description, Logos */}
        <div className="col-span-1 flex flex-col gap-4 lg:col-span-4">
          <Link
            href="/"
            aria-label="Nest SMS Homepage"
            title="Nest SMS Homepage"
            className="w-fit"
          >
            <Image
              src="/images/shared/logo/nestsms-logo.svg" // Update with your actual path
              alt="Nest SMS Logo"
              width={160}
              height={40}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>

          <Text variant="paragraphMedium" className="pr-4 text-gray-600">
            Nest SMS is your go-to solution for bulk SMS services, designed to
            enhance your communication strategy. With our innovative platform,
            you can effortlessly connect with your audience and drive engagement
            like never before.
          </Text>

          <FlexColumn className="mt-4 gap-3">
            <Text variant="labelLarge" weight="bold" className="text-gray-900">
              Payment Gateways
            </Text>
            <div className="mt-2 flex items-center gap-3">
              {PAYMENT_GATEWAYS.map(gateway => (
                <div
                  key={gateway.alt}
                  className="flex items-center justify-center rounded-full bg-white px-4 py-2 shadow-sm"
                >
                  <Image
                    src={gateway.src}
                    alt={gateway.alt}
                    width={60}
                    height={24}
                    className="h-6 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </FlexColumn>

          <FlexColumn className="mt-5 gap-3">
            <Text variant="labelLarge" weight="bold" className="text-gray-900">
              Ask AI about NestSMS
            </Text>
            <div className="mt-3 flex items-center gap-4">
              {AI_ICONS.map(icon => (
                <Image
                  key={icon.alt}
                  src={icon.src}
                  alt={icon.alt}
                  width={24}
                  height={24}
                  className="h-6 w-6 cursor-pointer object-contain transition-all"
                />
              ))}
            </div>
          </FlexColumn>
        </div>

        {/* Right Columns: Navigation Links */}
        <div className="col-span-1 lg:col-span-8 lg:pl-12">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {/* Dynamic Navigation Columns */}
            {Object.entries(FOOTER_NAVIGATION).map(([category, links]) => (
              <NavigationColumn key={category} title={category} links={links} />
            ))}

            {/* Static Contact Column */}
            <NavigationColumn title="Contact" links={CONTACT_INFO} />
          </div>
        </div>
      </div>

      {/* Decorative Background Graphic */}
      <div className="pointer-events-none relative mt-12 flex h-32 w-full items-end justify-center opacity-40 select-none md:h-64">
        <Image
          src="/images/shared/footer/nestsms.svg"
          alt="Nest SMS Background"
          fill
          className="object-contain object-bottom"
          aria-hidden="true"
        />
      </div>

      {/* Bottom Legal / Copyright Bar */}
      <div className="relative z-10 flex flex-col-reverse items-center justify-between gap-4 md:flex-row">
        <Text variant="paragraphSmall" className="text-gray-500">
          Copyright © {currentYear}, Nest SMS Pvt. Ltd. All rights reserved.
        </Text>

        <nav aria-label="Legal navigation" className="flex items-center gap-6">
          {LEGAL_LINKS.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded transition-colors hover:text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <Text
                variant="paragraphSmall"
                className="text-gray-500 hover:text-gray-900"
              >
                {link.label}
              </Text>
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
