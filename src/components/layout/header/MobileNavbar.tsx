"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WHATSAPP_LOGO_SRC = "/images/shared/navbar/whatsapp.png";
const PHONE_HREF = "tel:+977-9715111199";
const PHONE_DISPLAY = "+977-9715111199";
const EMAIL_HREF = "mailto:info@nestsms.com";
const EMAIL_DISPLAY = "info@nestsms.com";

type MobileSubItem = {
  label: string;
  iconSrc: string;
};

type MobileNavItem = {
  id: number;
  label: string;
  link?: string;
  subItems?: MobileSubItem[];
};

const MOBILE_NAV_ITEMS: MobileNavItem[] = [
  { id: 1, label: "Home", link: "/" },
  { id: 2, label: "Features", link: "/features" },
  {
    id: 3,
    label: "Tools",
    subItems: [
      {
        label: "SMS Length & Pricing Calculator",
        iconSrc: "/images/shared/navbar/cash_icon.svg",
      },
      {
        label: "Unicode Character Calculator",
        iconSrc: "/images/shared/navbar/calculation_icon.svg",
      },
      {
        label: "VCF to CSV",
        iconSrc: "/images/shared/navbar/document_icon.svg",
      },
      {
        label: "Language Translator",
        iconSrc: "/images/shared/navbar/translate_icon.svg",
      },
    ],
  },
  { id: 4, label: "Contacts", link: "/contact" },
  { id: 5, label: "Blogs", link: "/blogs" },
];

// Iconify "simple-icons" set — brand-accurate logos, including the current "X" glyph
const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com", icon: "simple-icons:x" },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "simple-icons:instagram",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "simple-icons:linkedin",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "simple-icons:facebook",
  },
];

export function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openItemId, setOpenItemId] = useState<number | null>(3);

  const toggleItem = (id: number) => {
    setOpenItemId(prev => (prev === id ? null : id));
  };

  return (
    <>
      {/* Top bar actions: CTA + hamburger/close toggle */}
      <FlexRow className="items-center gap-2 lg:hidden">
        <Button variant="default" size="sm" className="w-auto">
          Get Started
        </Button>

        <button
          type="button"
          onClick={() => setIsMenuOpen(prev => !prev)}
          className="flex items-center justify-center rounded-sm p-2"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <Icon
            name={isMenuOpen ? "lucide:x" : "lucide:menu"}
            className="h-6 w-6"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </FlexRow>

      {/* Full-screen mobile menu panel */}
      {isMenuOpen && (
        <div
          className={cn(
            "fixed inset-x-0 bottom-0 z-40 overflow-y-auto lg:hidden",
            "top-[64px] bg-[#F3F4F6] px-4 pt-4 pb-8"
          )}
        >
          <FlexColumn className="gap-3">
            {MOBILE_NAV_ITEMS.map(item => {
              const isOpen = openItemId === item.id;

              if (item.subItems) {
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-md bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between px-4 py-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <Text
                        variant="labelLarge"
                        weight="medium"
                        className="uppercase"
                      >
                        {item.label}
                      </Text>
                      <Icon
                        name="lucide:chevron-down"
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <FlexColumn className="gap-1 px-2 pb-3">
                        {item.subItems.map(sub => (
                          <Link
                            key={sub.label}
                            href="#"
                            className="hover:bg-muted flex items-center gap-3 rounded-md px-3 py-3"
                          >
                            <FlexRow className="bg-primary/10 size-8 shrink-0 items-center justify-center rounded-md">
                              <Image
                                src={sub.iconSrc}
                                alt={`${sub.label} icon`}
                                width={20}
                                height={20}
                                className="size-5"
                              />
                            </FlexRow>
                            <Text variant="paragraphMedium" weight="medium">
                              {sub.label}
                            </Text>
                          </Link>
                        ))}
                      </FlexColumn>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.link ?? "#"}
                  className="block rounded-md bg-white px-4 py-4 shadow-sm"
                >
                  <Text
                    variant="labelLarge"
                    weight="medium"
                    className="uppercase"
                  >
                    {item.label}
                  </Text>
                </Link>
              );
            })}

            {/* Get in touch */}
            <FlexColumn className="gap-2 pt-4">
              <Text variant="labelLarge" weight="semibold">
                Get in touch
              </Text>
              <Link href={PHONE_HREF} className="flex items-center gap-2">
                <Image
                  src={WHATSAPP_LOGO_SRC}
                  alt="whatsapp Logo"
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
                <Text variant="paragraphMedium">{PHONE_DISPLAY}</Text>
              </Link>
              <Link href={EMAIL_HREF} className="flex items-center gap-2">
                <Text
                  variant="paragraphMedium"
                  className="text-muted-foreground"
                >
                  {EMAIL_DISPLAY}
                </Text>
              </Link>
            </FlexColumn>

            {/* Connect with us */}
            <FlexColumn className="gap-3 pt-4">
              <Text variant="labelLarge" weight="semibold">
                Connect with us
              </Text>
              <FlexRow className="gap-3">
                {SOCIAL_LINKS.map(social => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-10 items-center justify-center rounded-full bg-black"
                  >
                    <Icon
                      name={social.icon}
                      className="h-4 w-4 text-white"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </FlexRow>
            </FlexColumn>
          </FlexColumn>
        </div>
      )}
    </>
  );
}
