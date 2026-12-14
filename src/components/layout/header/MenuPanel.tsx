import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import {
  EMAIL_DISPLAY,
  EMAIL_HREF,
  LOGIN_URL,
  MenuPanelProps,
  MOBILE_NAV_ITEMS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SOCIAL_LINKS,
  WHATSAPP_LOGO_SRC,
} from "@/constants/navbar";
import { cn } from "@/lib/utils";

export default function MenuPanel({ isMenuOpen, openItemId, toggleItem, onClose }: MenuPanelProps) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-999 overflow-y-auto overscroll-contain lg:hidden",
        "top-15 bg-[#F3F4F6] px-4 pt-4 pb-8",
        "transition-all duration-300 ease-in-out",
        isMenuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0",
      )}
    >
      <FlexColumn className="gap-3">
        {MOBILE_NAV_ITEMS.map((item) => {
          const isOpen = openItemId === item.id;

          if (item.subItems) {
            return (
              <div key={item.id} className="overflow-hidden rounded-[8px] bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between px-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <Text variant="labelLarge" weight="medium" className="uppercase">
                    {item.label}
                  </Text>
                  <Icon
                    name="lucide:chevron-down"
                    className={cn(
                      "h-4 w-4 transition-transform duration-300",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* submenu section for mobile view */}
                <FlexColumn
                  className={cn(
                    "gap-1 overflow-hidden px-2",
                    "transition-all duration-300 ease-in-out",
                    isOpen
                      ? "max-h-96 translate-x-0 pb-3 opacity-100"
                      : "pointer-events-none max-h-0 -translate-x-3 pb-0 opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    {item.subItems.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href ?? "#"}
                        onClick={onClose}
                        className="hover:bg-muted flex items-center gap-3 rounded-sm px-3 py-3"
                      >
                        <FlexRow className="bg-primary/10 size-8 shrink-0 items-center justify-center rounded-md">
                          <Image
                            src={sub.iconSrc}
                            alt={`${sub.label} icon`}
                            width={20}
                            height={20}
                            className="size-8 rounded-md"
                          />
                        </FlexRow>
                        <Text variant="labelLarge" weight="semibold">
                          {sub.label}
                        </Text>
                      </Link>
                    ))}
                  </div>
                </FlexColumn>
              </div>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.link ?? "#"}
              onClick={onClose}
              className="block rounded-sm bg-white px-4 py-5 shadow-xs"
            >
              <Text variant="labelLarge" weight="medium" className="uppercase">
                {item.label}
              </Text>
            </Link>
          );
        })}

        <Link
          href={LOGIN_URL}
          onClick={onClose}
          className="border-primary text-primary block rounded-sm border bg-white px-4 py-4 text-center font-medium"
        >
          Login to your account
        </Link>

        {/* Get in touch */}
        <FlexColumn className="gap-2 pt-4">
          <Text variant="paragraphLarge" weight="semibold">
            Get in touch
          </Text>
          <Link href={PHONE_HREF} onClick={onClose} className="flex items-center gap-2">
            <Image
              src={WHATSAPP_LOGO_SRC}
              alt="whatsapp Logo"
              width={20}
              height={20}
              className="h-6 w-6"
            />
            <Text variant="paragraphLarge" weight="medium">
              {PHONE_DISPLAY}
            </Text>
          </Link>
          <Link href={EMAIL_HREF} onClick={onClose} className="flex items-center gap-2">
            <Text variant="paragraphLarge" className="text-muted-foreground">
              {EMAIL_DISPLAY}
            </Text>
          </Link>
        </FlexColumn>

        {/* Connect with us */}
        <FlexColumn className="gap-3 pt-2">
          <Text variant="paragraphLarge" weight="semibold">
            Connect with us
          </Text>
          <FlexRow className="gap-3">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full bg-black"
              >
                <Image
                  src={social.src}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </FlexRow>
        </FlexColumn>
      </FlexColumn>
    </div>
  );
}
