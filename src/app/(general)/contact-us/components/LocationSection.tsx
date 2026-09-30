import Image from "next/image";
import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import { Container, Text } from "@/components/common/layout";
import { CONTACTS } from "@/constants/contact-us";

export default function LocationSection() {
  const { location, contact, socials, map } = CONTACTS;

  return (
    <Container as="section" className="relative z-50 w-full py-6 sm:py-12">
      <h2 className="sr-only">Contact details and location</h2>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left Column: Contact Details */}
        <div className="flex flex-col gap-10 md:gap-12 lg:pr-10">
          {/* Location Block */}
          <div className="flex flex-col gap-3">
            <Text as="h3" variant="heading4" weight="semibold" className="text-slate-800">
              {location.title}
            </Text>
            <Text variant="paragraphLarge" className="text-slate-600">
              {location.address}
            </Text>
          </div>

          {/* Direct Contact Block */}
          <div className="flex flex-col gap-3">
            <Text as="h3" variant="heading4" weight="semibold" className="text-slate-800">
              {contact.title}
            </Text>
            <div className="flex flex-col gap-1.5">
              <Text variant="paragraphLarge" className="text-slate-600">
                {contact.phoneLabel}{" "}
                <Link
                  href="tel:+9779815111199"
                  className="font-bold text-slate-700 underline-offset-2 hover:underline"
                >
                  {contact.phone}
                </Link>
              </Text>
              <Text variant="paragraphLarge" className="text-slate-600">
                {contact.emailLabel}{" "}
                <Link
                  href={`mailto:${contact.email}`}
                  className="font-bold text-slate-700 underline-offset-2 hover:underline"
                >
                  {contact.email}
                </Link>
              </Text>
            </div>
          </div>

          {/* Social Media Block */}
          <div className="flex flex-col gap-4">
            <Text as="h3" variant="heading4" weight="semibold" className="text-slate-800">
              {socials.title}
            </Text>
            <div className="flex items-center gap-3">
              {socials.links.map((link) => (
                <Link
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${link.platform}`}
                  className="hover:bg-primary flex h-10 w-10 items-center justify-center rounded-full bg-slate-600 text-white focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-none"
                >
                  <Image
                    src={link.src}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: lightweight map link; no third-party scripts before interaction. */}
        <div className="relative z-50 w-full">
          <Link
            href={map.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 md:aspect-[4/3] lg:aspect-[1.2/1]"
            aria-label="Open location in Google Maps"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 [background-image:linear-gradient(#94a3b8_1px,transparent_1px),linear-gradient(90deg,#94a3b8_1px,transparent_1px)] [background-size:32px_32px] opacity-35"
            />
            <div className="relative flex max-w-xs flex-col items-center gap-3 rounded-xl bg-white/95 px-6 py-5 text-center shadow-lg backdrop-blur-sm">
              <span className="bg-primary flex size-12 items-center justify-center rounded-full text-white shadow-sm">
                <MapPin className="size-6" aria-hidden="true" />
              </span>
              <span className="font-semibold text-slate-900">Nest SMS, Lalitpur</span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-sky-700">
                Open in Google Maps
                <ExternalLink className="size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </Container>
  );
}
