import Link from "next/link";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { FooterLink } from "@/types/Footer";

export default function NavigationColumn({
  title,
  links,
  invertColors = false,
}: {
  title: string;
  links: FooterLink[];
  invertColors?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 lg:gap-6">
      <Text
        variant="labelLarge"
        weight="bold"
        className={invertColors ? "text-white" : "text-gray-900"}
      >
        {title}
      </Text>
      <ul className="flex flex-col gap-1 sm:gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              prefetch={link.href !== "/blogs/"}
              className={
                invertColors
                  ? "group inline-block rounded transition-colors duration-200 hover:text-white"
                  : "group hover:text-primary inline-block rounded transition-colors duration-200"
              }
            >
              <Text
                variant="paragraphMedium"
                className={cn(
                  invertColors
                    ? "text-white/80 group-hover:text-white"
                    : "group-hover:text-primary text-gray-600",
                  "hover:underline",
                )}
              >
                {link.label}
              </Text>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
