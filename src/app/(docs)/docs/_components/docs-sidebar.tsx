"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/common/icon";

const sidebarSections = [
  {
    title: "Getting Started",
    items: [
      { label: "Introduction", href: "/docs" },
      { label: "API Keys", href: "/docs/api-keys" },
      // { label: "Local Development", href: "/docs/local-development" },
      // { label: "Migrating API Keys", href: "/docs/migrating-api-keys" },
    ],
  },
  {
    title: "Framework Quickstarts",
    items: [
      { label: "Next.js", href: "/docs/frameworks/nextjs" },
      { label: "React", href: "/docs/frameworks/react" },
      { label: "Vue", href: "/docs/frameworks/vue" },
      { label: "Python", href: "/docs/frameworks/python" },
    ],
  },
];

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-6 pb-6">
      {/* Navigation Sections */}
      {sidebarSections.map(section => (
        <div key={section.title}>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-[#1F2937] dark:text-gray-200">
            {section.title}
          </h3>
          <ul className="space-y-2.5">
            {section.items.map(item => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "text-black dark:text-blue-500"
                      : "text-[#4B5563]/80 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Bottom Navigation */}
      <div className="border-t border-gray-200 pt-6 dark:border-gray-800">
        <nav className="space-y-2.5">
          <SidebarBottomItem
            icon={<Icon name="reicon:doc-text" />}
            href="/docs"
            label="Docs"
          />
          <SidebarBottomItem
            icon={<Icon name="bi:code-slash" />}
            href="/docs/developers"
            label="Developers"
          />
          <SidebarBottomItem
            icon={<Icon name="bytesize:video" />}
            href="/docs/learn"
            label="Learn"
          />
        </nav>
      </div>
    </div>
  );
}

function SidebarBottomItem({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
