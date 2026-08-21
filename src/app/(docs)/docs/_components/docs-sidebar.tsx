"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
          <SidebarBottomItem icon={<DocsIcon />} href="/docs" label="Docs" />
          <SidebarBottomItem
            icon={<CodeIcon />}
            href="/docs/developers"
            label="Developers"
          />
          <SidebarBottomItem
            icon={<LearnIcon />}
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

function DocsIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="6" y="4" width="12" height="16" rx="1" />
      <path d="M9 8h6M9 11h6M9 14h4" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="m8 9-4 3 4 3" />
      <path d="m16 9 4 3-4 3" />
      <path d="m14 5-4 14" />
    </svg>
  );
}

function LearnIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="m9 9 6 3-6 3V9Z" />
    </svg>
  );
}
