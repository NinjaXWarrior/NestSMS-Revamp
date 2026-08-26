import Image from "next/image";
import Link from "next/link";
import { Container, Text } from "@/components/common/layout";
import { CONTACTS } from "@/constants/contact";

export default function LocationSection() {
  const { location, contact, socials, map } = CONTACTS;

  return (
    <Container as="section" className="py-12">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left Column: Contact Details */}
        <div className="flex flex-col gap-10 md:gap-12 lg:pr-10">
          {/* Location Block */}
          <div className="flex flex-col gap-3">
            <Text
              as="h3"
              variant="heading4"
              weight="semibold"
              className="text-slate-800"
            >
              {location.title}
            </Text>
            <Text variant="paragraphLarge" className="text-slate-600">
              {location.address}
            </Text>
          </div>

          {/* Direct Contact Block */}
          <div className="flex flex-col gap-3">
            <Text
              as="h3"
              variant="heading4"
              weight="semibold"
              className="text-slate-800"
            >
              {contact.title}
            </Text>
            <div className="flex flex-col gap-1.5">
              <Text variant="paragraphLarge" className="text-slate-600">
                {contact.phoneLabel}{" "}
                <Text as="span" weight="bold" className="text-slate-700">
                  {contact.phone}
                </Text>
              </Text>
              <Text variant="paragraphLarge" className="text-slate-600">
                {contact.emailLabel}{" "}
                <Text as="span" weight="bold" className="text-slate-700">
                  {contact.email}
                </Text>
              </Text>
            </div>
          </div>

          {/* Social Media Block */}
          <div className="flex flex-col gap-4">
            <Text
              as="h3"
              variant="heading4"
              weight="semibold"
              className="text-slate-800"
            >
              {socials.title}
            </Text>
            <div className="flex items-center gap-3">
              {socials.links.map(link => (
                <Link
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${link.platform}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-600 text-white transition-transform hover:scale-110 hover:bg-slate-700 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-none"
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

        {/* Right Column: Interactive Map Mockup */}
        <div className="relative w-full">
          <Link
            href={map.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-slate-100 shadow-sm transition-shadow hover:shadow-md md:aspect-[4/3] lg:aspect-[1.2/1]"
            aria-label="Open location in Google Maps"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.9671561450104!2d85.30901357628942!3d27.68740997619395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1b665586d5cb%3A0x33fd4202091e0911!2sNest%20Nepal%20-%20Domain%2C%20Hosting%20%26%20Cloud%20Services!5e0!3m2!1sen!2snp!4v1787041253099!5m2!1sen!2snp"
              width="600"
              height="450"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full"
            ></iframe>
          </Link>
        </div>
      </div>
    </Container>
  );
}
