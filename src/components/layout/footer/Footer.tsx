import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import {
  AI_Model_ICONS,
  CONTACT_INFO,
  FOOTER_NAVIGATION,
  LEGAL_LINKS,
  PAYMENT_GATEWAYS,
} from "@/constants/footer-links";
import { SOCIAL_PROOF } from "@/constants/home";
import { cn } from "@/lib/utils";
import NavigationColumn from "./NavigationColumn";

export default async function Footer({ invertColors = false }: { invertColors?: boolean }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer aria-label="Site footer" className={cn("p-4 sm:p-8", invertColors ? "" : "bg-primary")}>
      <div
        className={cn(
          "relative mx-auto overflow-hidden rounded-xl bg-white py-8 sm:p-8 md:rounded-[12px] 2xl:pt-14",
          invertColors ? "gradient-card text-white" : "bg-white",
        )}
      >
        <div className="container">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="Nest SMS Homepage"
              title="Nest SMS Homepage"
              className="w-fit"
            >
              <Image
                src={cn(
                  invertColors
                    ? "/images/shared/logo/white-logo.svg"
                    : "/images/shared/logo/nestsms-logo.svg",
                )}
                alt="Nest SMS Logo"
                width={215}
                height={32}
                className="relative z-20 cursor-pointer"
              />
            </Link>

            <div className="hidden items-center gap-2 sm:flex">
              <Text
                className={cn("text-sm font-medium", invertColors ? "text-white" : "text-gray-600")}
              >
                Our Socials :
              </Text>
              <div className="flex items-center gap-1">
                {SOCIAL_PROOF.social.icons.map((icon) => (
                  <Link
                    key={icon.name}
                    href={icon.href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${icon.name} page`}
                    className="mx-1 inline-block"
                  >
                    <Image
                      src={icon.src}
                      className={cn(
                        "hover:text-primary size-6 cursor-pointer transition-colors",
                        invertColors && "text-white",
                        icon.name == "Facebook" && "size-7!",
                      )}
                      height={50}
                      width={50}
                      alt={icon.name}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {/* Main Footer Content */}
          <div className="relative z-10 grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Branding + Description + Desktop Payment + Desktop AI */}
            <FlexColumn className="col-span-1 gap-4 lg:col-span-4">
              {/* Logo */}

              {/* Description */}
              <Text
                variant="paragraphMedium"
                className={cn("pr-4", invertColors ? "text-white/80" : "text-gray-600")}
              >
                Nest SMS is your go-to solution for bulk SMS services, designed to enhance your
                communication strategy. With our innovative platform, you can effortlessly connect
                with your audience and drive engagement like never before.
              </Text>

              {/* Desktop Payment + AI */}
              <div className="hidden flex-wrap justify-between gap-2 sm:flex lg:flex-col">
                {/* Payment Gateways */}
                <FlexColumn className="mt-4 gap-3">
                  <Text
                    variant="labelLarge"
                    weight="semibold"
                    className={invertColors ? "text-white" : "text-gray-900"}
                  >
                    Payment Gateways
                  </Text>

                  <FlexRow className="mt-2 items-center gap-3">
                    {PAYMENT_GATEWAYS.map((gateway) => (
                      <div
                        key={gateway.alt}
                        className="flex items-center justify-center rounded-full bg-white px-4 py-2 shadow-sm"
                      >
                        <Image
                          src={gateway.src}
                          alt={gateway.alt}
                          width={130}
                          height={130}
                          className="h-6 w-auto object-contain"
                        />
                      </div>
                    ))}
                  </FlexRow>
                </FlexColumn>

                {/* Ask AI */}
                <FlexColumn className="mt-6 gap-3 lg:mt-8">
                  <Text
                    variant="labelLarge"
                    weight="semibold"
                    className={invertColors ? "text-white" : "text-gray-900"}
                  >
                    Ask AI about NestSMS
                  </Text>

                  <FlexRow className="mt-2 items-center gap-4">
                    {AI_Model_ICONS.map(({ name, link, src, iconclassNzame }) =>
                      link ? (
                        <Link
                          href={link}
                          key={name}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ask ${name} about Nest SMS`}
                        >
                          <Icon
                            icon={src}
                            aria-hidden="true"
                            className={cn(
                              "size-8 cursor-pointer object-contain",
                              invertColors && "stroke-white!",
                              iconclassNzame,
                            )}
                          />
                        </Link>
                      ) : null,
                    )}
                  </FlexRow>
                </FlexColumn>
              </div>
            </FlexColumn>

            {/* Right Columns: Navigation Links */}
            <div className="col-span-1 lg:col-span-8 lg:pl-4">
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-2">
                {/* Dynamic Navigation Columns */}
                {Object.entries(FOOTER_NAVIGATION).map(([category, links]) => (
                  <NavigationColumn
                    key={category}
                    title={category}
                    links={links}
                    invertColors={invertColors}
                  />
                ))}

                {/* Contact */}
                <NavigationColumn
                  title="Contact"
                  links={CONTACT_INFO}
                  invertColors={invertColors}
                />
              </div>
            </div>

            {/* Mobile Payment + AI */}
            <FlexColumn className="col-span-1 gap-8 sm:hidden">
              <div className="flex items-center gap-2">
                <Text
                  className={cn(
                    "text-sm font-medium",
                    invertColors ? "text-white" : "text-gray-600",
                  )}
                >
                  Our Socials :
                </Text>
                <div className="flex items-center gap-1">
                  {SOCIAL_PROOF.social.icons.map((icon) => (
                    <Link
                      key={icon.name}
                      href={icon.href || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit our ${icon.name} page`}
                      className="mx-1 inline-block"
                    >
                      <Image
                        src={icon.src}
                        className={cn(
                          "hover:text-primary size-7 cursor-pointer transition-colors",
                          invertColors && "text-white",
                          icon.name == "Facebook" && "size-8!",
                        )}
                        height={50}
                        width={50}
                        alt={icon.name}
                      />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Payment Gateways */}
              <FlexColumn className="gap-3">
                <Text
                  variant="labelLarge"
                  weight="semibold"
                  className={invertColors ? "text-white" : "text-gray-900"}
                >
                  Payment Gateways
                </Text>

                <div className="mt-1 flex items-center gap-3">
                  {PAYMENT_GATEWAYS.map((gateway) => (
                    <div
                      key={gateway.alt}
                      className="flex items-center justify-center rounded-full bg-white px-2 py-2 shadow-sm sm:px-4"
                    >
                      <Image
                        src={gateway.src}
                        alt={gateway.alt}
                        width={60}
                        height={40}
                        className="w-auto object-contain sm:h-6"
                      />
                    </div>
                  ))}
                </div>
              </FlexColumn>

              {/* Ask AI */}
              <FlexColumn className="gap-3">
                <Text
                  variant="labelLarge"
                  weight="semibold"
                  className={invertColors ? "text-white" : "text-gray-900"}
                >
                  Ask AI about NestSMS
                </Text>

                <div className="mt-1 flex items-center gap-4">
                  {AI_Model_ICONS.map(({ name, link, src, iconclassNzame }) =>
                    link ? (
                      <Link
                        href={link}
                        key={name}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask ${name} about Nest SMS`}
                      >
                        <Icon
                          icon={src}
                          aria-hidden="true"
                          className={cn(
                            "size-8 cursor-pointer object-contain",
                            invertColors && "stroke-white!",
                            iconclassNzame,
                          )}
                        />
                      </Link>
                    ) : null,
                  )}
                </div>
              </FlexColumn>
            </FlexColumn>
          </div>

          {/* Decorative Background Graphic - Desktop */}
          <div
            className="pointer-events-none relative hidden h-25 w-full items-end justify-center opacity-40 select-none sm:flex md:mt-6! md:h-32 lg:h-64"
            style={{ position: "relative" }}
          >
            <Image
              src="/images/shared/footer/nestsms.svg"
              alt="Nest SMS Background"
              fill
              className="object-contain object-bottom"
              aria-hidden="true"
            />
          </div>

          {/* Mobile Decorative NEST SMS */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden sm:hidden">
            {invertColors ? (
              <div className="absolute top-[25%] right-0 -translate-y-full min-[500px]:top-[25%] min-[600px]:top-[22%]">
                <p className="relative z-99 mr-6 origin-right -rotate-90 bg-linear-to-b from-white/20 to-white/0 bg-clip-text text-[42vw] leading-none font-semibold tracking-tighter whitespace-nowrap text-transparent min-[400px]:text-[28vw]">
                  NEST SMS
                </p>
              </div>
            ) : (
              <div className="absolute top-[25%] right-0 -translate-y-full min-[500px]:top-[25%] min-[600px]:top-[22%]">
                <p className="mr-6 origin-right -rotate-90 bg-linear-to-b from-[#0EA5E9]/1 via-[#0EA5E9]/5 to-white bg-clip-text text-[42vw] leading-none font-semibold tracking-tighter whitespace-nowrap text-transparent min-[400px]:text-[28vw]">
                  NEST SMS
                </p>
              </div>
            )}
            <div className="absolute top-[25%] right-0 -translate-y-full min-[500px]:top-[25%] min-[600px]:top-[22%]">
              <p className="mr-6 origin-right -rotate-90 bg-linear-to-b from-[#0EA5E9]/30 via-[#0EA5E9]/5 to-white bg-clip-text text-[42vw] leading-none font-semibold tracking-tighter whitespace-nowrap text-transparent min-[400px]:text-[28vw]">
                NEST SMS
              </p>
            </div>
          </div>

          {/* Bottom Legal / Copyright Bar */}
          <div className="relative z-10 mt-8 flex flex-col-reverse gap-2 sm:items-center sm:justify-between sm:gap-4 lg:flex-row">
            {/* Copyright */}
            <Text
              variant="paragraphSmall"
              className={invertColors ? "text-white/70" : "text-gray-500"}
            >
              Copyright © {currentYear}, Nest SMS Pvt. Ltd. All rights reserved.
            </Text>

            {/* Legal Navigation */}
            <nav aria-label="Legal navigation" className="flex items-center gap-6">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "rounded transition-colors",
                    invertColors ? "hover:text-white" : "hover:text-gray-900",
                  )}
                >
                  <Text
                    variant="paragraphSmall"
                    className={cn(
                      invertColors ? "text-white/70" : "text-gray-500",
                      invertColors ? "hover:text-white" : "hover:text-gray-900",
                      "hover:text-primary hover:underline",
                    )}
                  >
                    {link.label}
                  </Text>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
