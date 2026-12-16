"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCheck, ChevronDown, Headset } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SOCIAL_LINKS, SUPPORT_LINKS, TOPBAR_PROMO } from "@/constants/navbar";

export function TopBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleScroll = () => setOpen(false);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <div className="bg-primary-gradient pointer-events-auto relative z-20 hidden text-white lg:block">
      <div className="container flex h-10 items-center justify-between gap-6 text-sm">
        {/* Socials */}
        <ul className="flex items-center gap-1">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.label}>
              <Link
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Nest SMS on ${social.label}`}
                className="flex size-7 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <Image src={social.src} alt="" width={14} height={14} className="size-3.5" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Promo, styled as a delivered SMS */}
        <p className="hidden items-center gap-3 xl:flex">
          <span className="flex items-center gap-2 rounded-full rounded-bl-sm bg-white/15 px-3 py-1 ring-1 ring-white/30">
            {TOPBAR_PROMO.text}
            <CheckCheck className="size-4" aria-label="Delivered" />
          </span>
        </p>

        {/* Support */}
        <div className="flex items-center gap-4">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              openOnHover
              delay={100}
              closeDelay={150}
              className="group hover:text-primary data-popup-open:text-primary flex cursor-pointer items-center gap-2 rounded-full bg-white/15 py-0.5 pr-3 pl-0.5 font-medium text-white ring-1 ring-white/40 backdrop-blur-sm transition-colors duration-200 ease-in-out hover:bg-white data-popup-open:bg-white"
            >
              <span className="text-primary group-hover:bg-primary group-data-popup-open:bg-primary flex size-6 items-center justify-center rounded-full bg-white shadow-sm transition-colors duration-200 ease-in-out group-hover:text-white group-data-popup-open:text-white">
                <Headset className="size-3.5" aria-hidden="true" />
              </span>
              Support
              <ChevronDown
                className="size-3.5 transition-transform duration-200 ease-in-out group-data-popup-open:rotate-180"
                aria-hidden="true"
              />
            </PopoverTrigger>
            <PopoverContent
              side="bottom"
              align="end"
              sideOffset={8}
              className="min-w-48 bg-white p-1.5 text-sm text-slate-700 shadow-none ring-1 ring-slate-200"
            >
              <ul className="w-full">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="hover:text-primary hover:bg-primary/10 block rounded-md px-3 py-2 whitespace-nowrap transition-colors duration-150 ease-in-out"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}
