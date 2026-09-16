"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import featuresData from "@/data/features-page.json";

export function AllFeatureDropdown() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setOpen(false);
    if (href.startsWith("#")) {
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="group flex w-full items-center justify-between bg-transparent!"
          >
            All Features
            <Icon
              icon={"akar-icons:chevron-down"}
              className="transition-transform duration-300 group-aria-expanded:rotate-180 group-data-[popup-open]:rotate-180"
            />
          </Button>
        }
      />
      <PopoverContent className="w-full border-0! bg-transparent shadow-none">
        <div className="container p-0! min-[840px]:px-8! sm:px-6!">
          <div className="container rounded-md border bg-white p-5! shadow-2xl">
            {featuresData.sidebar.map((group) => (
              <div key={group.id} className="mb-2">
                <Text as="p" variant={"paragraphLarge"} weight={"semibold"} className="mb-2">
                  {group.title}
                </Text>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id} className="mb-1">
                      <Link
                        href={item.href}
                        className="font-medium text-gray-800 hover:underline"
                        onClick={(e) => {
                          if (item.href.startsWith("#")) {
                            e.preventDefault();
                          }
                          handleLinkClick(item.href);
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
