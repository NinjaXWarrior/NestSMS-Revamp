"use client";

import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

interface NavMenuProps {
  onOpenChange?: (open: boolean) => void;
}

type NavGroupItem = {
  label: string;
  description: string;
  href?: string;
  icon?: LucideIcon;
  iconSrc?: string;
};

type NavGroup = {
  title?: string;
  items: NavGroupItem[];
};

type NavItem = {
  id: number;
  label: string;
  subMenus?: NavGroup[];
  link?: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: 1, label: "Features", link: "/features" },

  {
    id: 2,
    label: "Tools",
    subMenus: [
      {
        items: [
          {
            label: "SMS Length & Pricing Calculator",
            description: "Character count, encoding & segment usage",
            href: "/tools/sms-length/",
            iconSrc: "/images/shared/navbar/cash_icon.svg",
          },
          {
            label: "Unicode Character Calculator",
            description: "Character count, encoding & segment usage",
            href: "/tools/unicode-length/",
            iconSrc: "/images/shared/navbar/calculation_icon.svg",
          },
          {
            label: "VCF to CSV",
            description: "Character count, encoding & segment usage",
            href: "/tools/vcf-to-csv/",
            iconSrc: "/images/shared/navbar/document_icon.svg",
          },
          {
            label: "Language Translator",
            description: "Character count, encoding & segment usage",
            href: "/tools/language-translator/",
            iconSrc: "/images/shared/navbar/translate_icon.svg",
          },
        ],
      },
    ],
  },
  { id: 3, label: "Blogs", link: "/blogs" },
  { id: 4, label: "Contact Us", link: "/contact" },
  { id: 5, label: "About Us", link: "/about" },
];

export function NavMenu({ onOpenChange }: NavMenuProps) {
  return (
    <NavigationMenu onOpenChange={onOpenChange}>
      <NavigationMenuList>
        {NAV_ITEMS.map(item => (
          <NavigationMenuItem key={item.id}>
            {item.subMenus ? (
              <>
                <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <FlexRow className="justify-center gap-8 p-3">
                    {item.subMenus.map((group, index) => (
                      <FlexColumn key={index} className="gap-3">
                        <Text
                          variant="labelLarge"
                          weight="regular"
                          className="px-2 capitalize"
                        >
                          {group.title}
                        </Text>

                        <ul className="grid w-full grid-cols-4 items-center justify-center gap-4">
                          {group.items.map(
                            ({
                              label,
                              description,
                              href,
                              icon: Icon,
                              iconSrc,
                            }) => (
                              <li key={label}>
                                <NavigationMenuLink
                                  href={href ?? "#"}
                                  className="hover:bg-muted flex flex-col items-center gap-2 rounded-md p-12 text-center"
                                >
                                  <FlexRow className="text-foreground bg-primary/10 size-10 shrink-0 items-center justify-center rounded-md">
                                    {Icon ? (
                                      <Icon className="size-5" />
                                    ) : iconSrc ? (
                                      <Image
                                        src={iconSrc}
                                        alt={`${label} icon`}
                                        width={40}
                                        height={40}
                                        className="size-14"
                                      />
                                    ) : null}
                                  </FlexRow>
                                  <FlexColumn className="items-center gap-1">
                                    <Text
                                      as="span"
                                      variant="paragraphLarge"
                                      weight="medium"
                                      className="text-foreground whitespace-nowrap"
                                    >
                                      {label}
                                    </Text>
                                    <Text
                                      as="span"
                                      variant="paragraphSmall"
                                      weight="regular"
                                      className="text-muted-foreground"
                                    >
                                      {description}
                                    </Text>
                                  </FlexColumn>
                                </NavigationMenuLink>
                              </li>
                            )
                          )}
                        </ul>
                      </FlexColumn>
                    ))}
                  </FlexRow>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                href={item.link}
                className={cn(navigationMenuTriggerStyle(), "font-normal")}
              >
                {item.label}
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
