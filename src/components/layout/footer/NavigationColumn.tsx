import Link from "next/link";
import { Text } from "@/components/common/layout";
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
    <div className="flex flex-col gap-3 sm:gap-6">
      <Text
        variant="labelLarge"
        weight="bold"
        className={invertColors ? "text-white" : "text-gray-900"}
      >
        {title}
      </Text>
      <ul className="flex flex-col gap-2 sm:gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className={
                invertColors
                  ? "group inline-block rounded transition-colors duration-200 hover:text-white focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                  : "group inline-block rounded transition-colors duration-200 hover:text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
              }
            >
              <Text
                variant="paragraphMedium"
                className={
                  invertColors
                    ? "text-white/80 group-hover:text-white"
                    : "text-gray-600 group-hover:text-blue-600"
                }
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
