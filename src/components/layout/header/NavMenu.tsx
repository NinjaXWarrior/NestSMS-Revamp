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
  {
    id: 1,
    label: "Products",
    subMenus: [
      {
        title: "DX Platform",
        items: [
          {
            label: "Previews",
            description: "Helping teams ship 6× faster",
            icon: Cpu,
          },
          { label: "AI", description: "Powering breakthroughs", icon: Search },
        ],
      },
      {
        title: "Managed Infrastructure",
        items: [
          {
            label: "Rendering",
            description: "Fast, scalable, and reliable",
            icon: Globe,
          },
          {
            label: "Observability",
            description: "Trace every step",
            icon: Eye,
          },
          {
            label: "Security",
            description: "Scale without compromising",
            icon: Shield,
          },
        ],
      },
      {
        title: "Open Source",
        items: [
          {
            label: "Next.js",
            description: "The native Next.js platform",
            icon: Rocket,
          },
          {
            label: "Turborepo",
            description: "Speed with Enterprise scale",
            icon: Box,
          },
          {
            label: "AI SDK",
            description: "The AI Toolkit for TypeScript",
            icon: Palette,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    label: "Solutions",
    subMenus: [
      {
        title: "Use Cases",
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
          {
            label: "Multi-tenant Platforms",
            description: "Scale apps with one codebase",
            icon: Globe,
          },
          {
            label: "Web Apps",
            description: "Ship features, not infrastructure",
            icon: Search,
          },
        ],
      },
      {
        title: "Users",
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
  {
    id: 3,
    label: "Resources",
    subMenus: [
      {
        title: "Tools",
        items: [
          {
            label: "Resource Center",
            description: "Today's best practices",
            icon: BookOpen,
          },
          {
            label: "Marketplace",
            description: "Extend and automate workflows",
            icon: Search,
          },
          {
            label: "Templates",
            description: "Jumpstart app development",
            icon: FileText,
          },
          { label: "Guides", description: "Find help quickly", icon: BookOpen },
          {
            label: "Partner Finder",
            description: "Get help from solution partners",
            icon: Search,
          },
        ],
      },
      {
        title: "Company",
        items: [
          {
            label: "Customers",
            description: "Trusted by the best teams",
            icon: Newspaper,
          },
          {
            label: "Blog",
            description: "The latest posts and changes",
            icon: FileText,
          },
          {
            label: "Changelog",
            description: "See what shipped",
            icon: BookOpen,
          },
          {
            label: "Press",
            description: "Read the latest news",
            icon: Newspaper,
          },
        ],
      },
    ],
  },
  { id: 4, label: "Enterprise", link: "#" },
  { id: 5, label: "Docs", link: "#" },
  { id: 6, label: "Pricing", link: "#" },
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
                        <Text variant="caption" className="px-2 capitalize">
                          {group.title}
                        </Text>
                        <ul className="space-y-1">
                          {group.items.map(
                            ({ label, description, icon: Icon }) => (
                              <li key={label}>
                                <NavigationMenuLink
                                  href="#"
                                  className="items-start gap-2.5"
                                >
                                  <FlexRow className="border-border text-foreground size-8 shrink-0 items-center justify-center rounded-md border">
                                    <Icon className="size-4" />
                                  </FlexRow>
                                  <FlexColumn>
                                    <Text
                                      as="span"
                                      variant="overline"
                                      className="text-foreground"
                                    >
                                      {label}
                                    </Text>
                                    <Text as="span" variant="overline">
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
                className={cn(navigationMenuTriggerStyle(), "font-medium")}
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
