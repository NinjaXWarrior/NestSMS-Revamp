"use client";

import Image from "next/image";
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
import { NAV_ITEMS, NavMenuProps } from "@/constants/navbar";
import { cn } from "@/lib/utils";

export function NavMenu({ onOpenChange }: NavMenuProps) {
  return (
    <NavigationMenu onOpenChange={onOpenChange}>
      <NavigationMenuList>
        {NAV_ITEMS.map((item) => (
          <NavigationMenuItem key={item.id}>
            {item.subMenus ? (
              <>
                <NavigationMenuTrigger className="cursor-pointer">
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <FlexRow className="justify-center gap-8 p-3">
                    {item.subMenus.map((group, index) => (
                      <FlexColumn key={index} className="gap-3">
                        <Text
                          variant="labelLarge"
                          weight="regular"
                          className="cursor-pointer px-2 capitalize"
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
                                      className="text-foreground xl:whitespace-nowrap"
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
