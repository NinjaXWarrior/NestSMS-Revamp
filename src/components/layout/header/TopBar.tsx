import Image from "next/image";
import Link from "next/link";
import { Headset, Phone } from "lucide-react";
import Icon from "@/components/common/icon";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIAL_LINKS,
  SUPPORT_LINKS,
  TOPBAR_PROMO,
} from "@/constants/navbar";

export function TopBar() {
  return (
    <div className="hidden bg-slate-900 text-white lg:block">
      <div className="container mx-auto flex h-10 items-center justify-between gap-6 px-4 text-sm">
        {/* Socials */}
        <ul className="flex items-center gap-4">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.label}>
              <Link
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Nest SMS on ${social.label}`}
                className="block opacity-80 transition-opacity hover:opacity-100"
              >
                <Image src={social.src} alt="" width={16} height={16} className="size-4" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Promo */}
        <p className="hidden items-center gap-3 xl:flex">
          <span className="text-white/90">{TOPBAR_PROMO.text}</span>
          <Link
            href={TOPBAR_PROMO.href}
            className="bg-primary rounded-full px-3 py-0.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            {TOPBAR_PROMO.cta}
          </Link>
        </p>

        {/* Phone + Support */}
        <div className="flex items-center gap-5">
          <Link
            href={PHONE_TEL}
            className="flex items-center gap-1.5 text-white/90 hover:text-white"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {PHONE_DISPLAY}
          </Link>

          {/* Opens on hover and keyboard focus; stays inside the header's stacking context. */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-0.5 hover:border-white/60"
            >
              <Headset className="size-3.5" aria-hidden="true" />
              Support
              <Icon
                name="lucide:chevron-down"
                className="size-3.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180"
                aria-hidden="true"
              />
            </button>
            <div className="invisible absolute top-full right-0 z-10 min-w-44 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-md bg-white p-1.5 text-slate-800 shadow-lg ring-1 ring-black/5">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:bg-muted block rounded-sm px-3 py-2 whitespace-nowrap"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
