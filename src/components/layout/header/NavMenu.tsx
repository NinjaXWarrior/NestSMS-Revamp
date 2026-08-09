"use client";

import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Box,
  Cpu,
  Eye,
  FileText,
  Globe,
  Newspaper,
  Palette,
  Rocket,
  Search,
  Shield,
} from "lucide-react";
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

type NavGroupItem = {
  label: string;
  description: string;
  icon: LucideIcon;
};

type NavGroup = {
  title: string;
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
        title: "Solutions",
        items: [
          {
            label: "AI Apps",
            description: "Deploy at the speed of AI",
            icon: Cpu,
          },
          {
            label: "Composable Commerce",
            description: "Power storefronts that convert",
            icon: Box,
          },
          {
            label: "Marketing Sites",
            description: "Launch campaigns fast",
            icon: Rocket,
          },
        ],
      },
      {
        title: "Toolkit",
        items: [
          {
            label: "Platform Engineers",
            description: "Automate away repetition",
            icon: Cpu,
          },
          {
            label: "Design Engineers",
            description: "Deploy for every idea",
            icon: Palette,
          },
        ],
      },
    ],
  },
  { id: 3, label: "Blogs", link: "/blogs" },
  { id: 3, label: "Contact Us", link: "/contact" },
  { id: 4, label: "About Us", link: "/about" },
];

export function NavMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {NAV_ITEMS.map(item => (
          <NavigationMenuItem key={item.id}>
            {item.subMenus ? (
              <>
                <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <FlexRow className="gap-8 p-3">
                    {item.subMenus.map(group => (
                      <FlexColumn key={group.title} className="w-56 gap-3">
                        <Text
                          variant="labelLarge"
                          weight="regular"
                          className="px-2 capitalize"
                        >
                          {group.title}
                        </Text>
                        <ul className="gap-2 space-y-1">
                          {group.items.map(
                            ({ label, description, icon: Icon }) => (
                              <li key={label}>
                                <NavigationMenuLink
                                  href="#"
                                  className="items-start gap-2.5"
                                >
                                  <FlexRow className="border-border text-foreground size-8 shrink-0 items-center justify-center rounded-sm border">
                                    <Icon className="size-4" />
                                  </FlexRow>
                                  <FlexColumn>
                                    <Text
                                      as="span"
                                      variant="paragraphSmall"
                                      weight="medium"
                                      className="text-foreground"
                                    >
                                      {label}
                                    </Text>
                                    <Text
                                      as="span"
                                      variant="paragraphXSmall"
                                      weight="regular"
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
