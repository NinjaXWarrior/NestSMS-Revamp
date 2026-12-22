import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCheck,
  CircleHelp,
  Headset,
  Info,
  MapPin,
  MessageSquareText,
} from "lucide-react";
import ChristmasFooterLogo from "@/components/christmas/ChristmasFooterLogo";
import { CHRISTMAS_ENABLED as xmas } from "@/components/christmas/config";
import FooterGifts from "@/components/christmas/FooterGifts";
import Snowfall from "@/components/christmas/Snowfall";
import WordmarkSnow from "@/components/christmas/WordmarkSnow";
import BeamWordmarkFooter from "@/components/ui/beam-wordmark-footer";
import { GET_STARTED_URL } from "@/constants/common-content";
import {
  AI_Model_ICONS,
  CONTACT_INFO,
  FOOTER_NAVIGATION,
  LEGAL_LINKS,
  PAYMENT_GATEWAYS,
  SUPPORT_HOURS,
} from "@/constants/footer-links";
import { SOCIAL_PROOF } from "@/constants/home";
import { PHONE_HREF, SOCIAL_LINKS } from "@/constants/navbar";
import FooterFlight from "./FooterFlight";

// Layout modelled on the Nest Nepal footer: brand row, link columns, social proof band, legal bar.

const COMPANY_ICONS = {
  About: Building2,
  "Contact us": Headset,
  FAQ: CircleHelp,
} as const;

const [CALL, WHATSAPP, EMAIL, ADDRESS] = CONTACT_INFO;

const GROUPS = [
  { title: "Product", links: FOOTER_NAVIGATION.Product },
  { title: "Tools", links: FOOTER_NAVIGATION.Tools },
  { title: "Support", links: [CALL, WHATSAPP, EMAIL] },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "https://myaccount.nestsms.com/login" },
      { label: "Get started", href: GET_STARTED_URL },
    ],
  },
];

const STATS = [
  { icon: CheckCheck, value: SOCIAL_PROOF.reliability.stat, label: "delivery rate" },
  { icon: MessageSquareText, value: SOCIAL_PROOF.messages.stat, label: "SMS delivered" },
];

const isExternal = (href: string) => /^https?:/.test(href);

/** A link whose underline grows from the left on hover, as in the Nest Nepal footer. */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group hover:text-primary inline-block w-fit text-slate-600 transition-colors"
    >
      {children}
      <span className="bg-primary block h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}

function Divider() {
  return <div className="border-b border-slate-200" />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-base font-semibold text-slate-900 md:text-lg">{children}</p>;
}

export default function Footer() {
  const year = new Date().getFullYear();

  const xmasFooterProps = xmas
    ? {
        wordTop: "#3d80de",
        wordFoot: "#c4dbf8",
        hideBottomFade: true,
        wordmarkStageClassName:
          "pb-[2.5cqw] bg-[linear-gradient(180deg,transparent_0%,rgba(210,228,252,0.48)_42%,rgba(186,210,244,0.75)_100%)]",
        wordmarkBackdrop: (
          <Snowfall className="z-0 opacity-90 [--xmas-fall:420px] [&>svg.flake]:text-white! [&>svg.flake]:[filter:drop-shadow(0_1px_2px_rgb(56_100_170/.35))]!" />
        ),
        wordmarkOverlay: (
          <>
            <FooterFlight />
            <WordmarkSnow />
          </>
        ),
        wordmarkForeground: (
          <>
            <Image
              src="/images/christmas/footer-snow.png"
              alt=""
              width={1400}
              height={467}
              sizes="100vw"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-auto w-full select-none"
            />
            <FooterGifts />
          </>
        ),
      }
    : {
        wordmarkOverlay: <FooterFlight />,
      };

  return (
    <BeamWordmarkFooter
      wordmark="NEST SMS"
      ruleStyle="transparent"
      {...xmasFooterProps}
      bottom={
        <div className="grid gap-x-8 gap-y-4 border-t border-slate-200 py-8 text-sm text-slate-600 lg:grid-cols-4">
          <p className="font-semibold text-slate-900">© {year} Nest SMS Pvt. Ltd.</p>
          <p className="leading-relaxed lg:col-span-2 lg:border-x lg:border-slate-200 lg:px-8">
            Nest SMS is a certified VAS provider and bulk SMS platform in Nepal, delivering
            campaigns, OTPs and alerts across NTC and Ncell. By using this site, you agree to our{" "}
            <Link href="/terms-and-conditions/" className="text-slate-900 underline">
              Terms and Conditions
            </Link>
            .
          </p>
          <div className="flex flex-col gap-2 lg:items-end lg:text-right">
            <nav aria-label="Legal" className="flex gap-5">
              {LEGAL_LINKS.map((link) => (
                <FooterLink key={link.label} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </nav>
            <p className="flex items-center gap-1">
              <Info className="size-3.5" aria-hidden="true" />
              Prices exclude 13% VAT
            </p>
            <p>
              Powered by{" "}
              <Link
                href="https://nestnepal.com"
                target="_blank"
                rel="noopener"
                className="font-semibold text-slate-900 hover:underline"
              >
                Nest Nepal
              </Link>
            </p>
          </div>
        </div>
      }
    >
      {/* Brand row */}
      <div className="grid gap-x-8 gap-y-6 pb-10 md:grid-cols-2 md:items-center lg:grid-cols-4">
        <Link href="/" aria-label="Nest SMS home" className="relative inline-block w-fit">
          {xmas ? (
            <ChristmasFooterLogo />
          ) : (
            <Image
              src="/images/shared/logo/nestsms-logo.svg"
              alt="Nest SMS"
              width={215}
              height={32}
              className="h-8 w-auto"
            />
          )}
          {xmas && (
            <Image
              src="/images/christmas/santa-hat.webp"
              alt=""
              width={160}
              height={212}
              sizes="24px"
              className="pointer-events-none absolute -top-[13px] -left-[7px] z-10 w-[22px] -rotate-[28deg]"
            />
          )}
        </Link>
        <nav
          aria-label="Company"
          className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end lg:col-span-2 lg:justify-center"
        >
          {FOOTER_NAVIGATION.Company.map((link) => {
            const Icon = COMPANY_ICONS[link.label as keyof typeof COMPANY_ICONS];
            return (
              <Link
                key={link.label}
                href={link.href}
                className="group hover:text-primary flex items-center gap-2 text-base font-semibold text-slate-900 transition-colors md:text-lg"
              >
                {Icon && <Icon className="text-primary size-5" aria-hidden="true" />}
                <span className="group-hover:underline">{link.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-col gap-1 text-sm md:col-span-2 lg:col-span-1 lg:items-end lg:text-right">
          <p className="font-semibold text-slate-900">Bulk SMS delivered across Nepal</p>
          <Link
            href={ADDRESS.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary flex items-center gap-1 text-slate-600"
          >
            <MapPin className="size-4" aria-hidden="true" />
            {ADDRESS.label}
          </Link>
        </div>
      </div>

      <Divider />

      {/* Link columns */}
      <nav
        aria-label="Footer navigation"
        className="grid grid-cols-2 gap-x-8 gap-y-10 py-10 lg:grid-cols-4"
      >
        {GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-3 text-base font-semibold text-slate-900 md:text-lg">{group.title}</p>
            <ul className="flex flex-col gap-2 text-base md:text-lg">
              {group.links.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
            {group.title === "Support" && (
              <p className="mt-3 text-sm text-slate-600">{SUPPORT_HOURS}</p>
            )}
          </div>
        ))}
      </nav>

      <Divider />

      {/* Social proof, payment methods and social links */}
      <div className="grid gap-x-8 gap-y-10 py-10 lg:grid-cols-4">
        <Image
          src="/images/about-us/journey.avif"
          alt="The Nest SMS team walking through the dashboard"
          width={360}
          height={200}
          className="hidden h-full min-h-48 w-full rounded-xl object-cover lg:block"
        />

        <div className="flex flex-col justify-center gap-8 lg:col-span-2">
          <div>
            <Eyebrow>Our social proof</Eyebrow>
            {/* Three equal cells: icon, bold figure over muted detail, thin dividers between. */}
            <ul className="grid gap-4 md:grid-cols-3 md:divide-x md:divide-slate-200">
              <li className="md:pr-4">
                <Link
                  href="https://share.google/US5tJJKR1yitb6DF8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3"
                >
                  <Image
                    src="/images/icons/google.svg"
                    alt="Google"
                    width={24}
                    height={24}
                    className="size-6"
                  />
                  <span className="flex flex-col">
                    <span className="text-lg font-semibold text-slate-900">4.3/5</span>
                    <span className="text-sm text-slate-600 group-hover:underline">
                      300+ reviews
                    </span>
                  </span>
                </Link>
              </li>
              {STATS.map(({ icon: Icon, value, label }) => (
                <li key={label} className="flex items-center gap-3 md:px-4 md:last:pr-0">
                  <Icon className="text-primary size-6 shrink-0" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="text-lg font-semibold text-slate-900">{value}</span>
                    <span className="text-sm text-slate-600">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            <div>
              <Eyebrow>Payment gateways</Eyebrow>
              <ul className="flex flex-wrap items-center gap-2" aria-label="Payment gateways">
                {PAYMENT_GATEWAYS.map((gateway) => (
                  <li
                    key={gateway.alt}
                    className="flex h-10 items-center rounded-lg bg-white px-3 ring-1 ring-slate-200"
                  >
                    <Image
                      src={gateway.src}
                      alt={gateway.alt}
                      width={80}
                      height={24}
                      className="h-5 w-auto object-contain"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>Social links</Eyebrow>
              <ul className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Nest SMS on ${social.label}`}
                      className="bg-primary-gradient hover:bg-primary-gradient-hover flex size-10 items-center justify-center rounded-full transition hover:-translate-y-0.5"
                    >
                      <Image src={social.src} alt="" width={16} height={16} className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Where the Nest Nepal footer has its world map, Nest SMS offers a person to talk to. */}
        <div className="flex flex-col gap-4 rounded-xl bg-white p-5 ring-1 ring-slate-200">
          <div>
            <p className="text-base font-semibold text-slate-900 md:text-lg">
              Need help choosing a plan?
            </p>
            <p className="mt-1 text-sm text-slate-600">Support: {SUPPORT_HOURS}</p>
          </div>
          <Link
            href={PHONE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-gradient hover:bg-primary-gradient-hover w-fit rounded-full px-5 py-2.5 text-base font-semibold text-white transition-all"
          >
            Talk to an expert
          </Link>
          <div>
            <p className="mb-2 text-sm text-slate-600">Ask AI to summarise NestSMS</p>
            <div className="flex items-center gap-4">
              {AI_Model_ICONS.map(({ name, link, src }) => (
                <Link
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask ${name} about Nest SMS`}
                  className="opacity-80 transition-opacity hover:opacity-100"
                >
                  <Image
                    src={src}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6 object-contain"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BeamWordmarkFooter>
  );
}
